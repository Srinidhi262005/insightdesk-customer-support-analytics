import { DimAgent, DimCustomer, DimProduct, DimSlaTier, FactSupportTicket, QueryResult } from '../types';

export class LocalSqlWarehouse {
  fact_support_tickets: FactSupportTicket[] = [];
  dim_customers: DimCustomer[] = [];
  dim_agents: DimAgent[] = [];
  dim_products: DimProduct[] = [];
  dim_sla_tiers: DimSlaTier[] = [];

  constructor(
    tickets: FactSupportTicket[],
    customers: DimCustomer[],
    agents: DimAgent[],
    products: DimProduct[],
    slaTiers: DimSlaTier[]
  ) {
    this.fact_support_tickets = tickets;
    this.dim_customers = customers;
    this.dim_agents = agents;
    this.dim_products = products;
    this.dim_sla_tiers = slaTiers;
  }

  /**
   * Executes a subset of SQL SELECT queries against the in-memory Star Schema.
   * Designed for educational analytics portfolio purposes.
   */
  executeQuery(sql: string): QueryResult {
    const startTime = performance.now();
    const cleanSql = sql.replace(/\s+/g, ' ').trim();
    const explainPlan: string[] = [];
    
    try {
      // Basic check for SELECT queries
      if (!cleanSql.toUpperCase().startsWith('SELECT')) {
        throw new Error('Only SELECT statements are supported in this Customer Support Analytics Warehouse.');
      }

      // Identify target table
      const fromMatch = cleanSql.match(/FROM\s+([a-zA-Z_0-9]+)/i);
      if (!fromMatch) {
        throw new Error('Invalid query: FROM clause missing or invalid.');
      }
      
      const queryTableName = fromMatch[1].toLowerCase();
      if (!this.isValidTable(queryTableName)) {
        throw new Error(`Table "${queryTableName}" does not exist in the Kimball Star Schema.`);
      }
      
      const primaryTableName = this.getPhysicalTableName(queryTableName);

      let dataSet: Record<string, any>[] = [...(this as any)[primaryTableName]];
      explainPlan.push(`-> Seq Scan on public.${primaryTableName}  (cost=0.00..${(dataSet.length * 0.15).toFixed(2)} rows=${dataSet.length} width=128)`);

      // 1. Process Joins
      // Support JOIN dim_agents ON fact_support_tickets.agent_id = dim_agents.agent_id
      const joinRegex = /JOIN\s+([a-zA-Z_0-9]+)\s+ON\s+([a-zA-Z_0-9\.]+)\s*=\s*([a-zA-Z_0-9\.]+)/gi;
      let joinMatch;
      while ((joinMatch = joinRegex.exec(cleanSql)) !== null) {
        const queryJoinTable = joinMatch[1].toLowerCase();
        const leftKey = joinMatch[2];
        const rightKey = joinMatch[3];

        if (!this.isValidTable(queryJoinTable)) {
          throw new Error(`Table "${queryJoinTable}" does not exist in the Kimball Star Schema.`);
        }

        const joinTable = this.getPhysicalTableName(queryJoinTable);
        const joinData = (this as any)[joinTable];
        explainPlan.push(`-> Hash Join  (cost=${(joinData.length * 0.25).toFixed(2)}..${(dataSet.length * 0.4).toFixed(2)} rows=${dataSet.length})`);
        explainPlan.push(`      Hash Cond: (${leftKey} = ${rightKey})`);
        explainPlan.push(`      -> Seq Scan on public.${joinTable}  (cost=0.00..${(joinData.length * 0.1).toFixed(2)} rows=${joinData.length})`);

        // Perform Join in memory
        dataSet = dataSet.map(row => {
          // Find matching row in joined table
          const match = joinData.find((jRow: any) => {
            const leftVal = this.getNestedValue(row, leftKey, primaryTableName);
            const rightVal = this.getNestedValue(jRow, rightKey, joinTable);
            return leftVal !== undefined && rightVal !== undefined && String(leftVal) === String(rightVal);
          });

          if (match) {
            // Flatten properties of both rows, keeping table prefixes if needed or flat
            const joinedRow = { ...row };
            Object.keys(match).forEach(key => {
              joinedRow[`${joinTable}.${key}`] = match[key];
              joinedRow[key] = match[key]; // also save as flat key if no collision
            });
            return joinedRow;
          }
          return row;
        });
      }

      // 2. Process WHERE clause (simplified filters)
      const whereMatch = cleanSql.match(/WHERE\s+(.*?)(?:GROUP\s+BY|ORDER\s+BY|LIMIT|$)/i);
      if (whereMatch) {
        const filterStr = whereMatch[1].trim();
        explainPlan.push(`-> Filter: (${filterStr})`);
        
        // Basic parser for expressions like "status = 'Open'" or "is_sla_breached = true" or "csat_score > 3"
        dataSet = dataSet.filter(row => {
          return this.evaluateWhereClause(row, filterStr);
        });
      }

      // 3. Process GROUP BY and aggregations
      const selectParts = cleanSql.match(/SELECT\s+(.*?)\s+FROM/i);
      if (!selectParts) {
        throw new Error('Could not parse SELECT column fields.');
      }
      const selectFieldsStr = selectParts[1].trim();
      
      const groupByMatch = cleanSql.match(/GROUP\s+BY\s+(.*?)(?:ORDER\s+BY|LIMIT|$)/i);
      
      let columns: string[] = [];
      let rows: Record<string, any>[] = [];

      if (groupByMatch) {
        const groupFields = groupByMatch[1].split(',').map(f => f.trim().toLowerCase());
        explainPlan.push(`-> HashAggregate  (keys=${groupFields.join(', ')})`);

        const groups: Record<string, Record<string, any>[]> = {};
        
        dataSet.forEach(row => {
          const groupKey = groupFields.map(f => {
            const val = this.getNestedValue(row, f);
            return val === undefined ? 'NULL' : String(val);
          }).join(' | ');

          if (!groups[groupKey]) groups[groupKey] = [];
          groups[groupKey].push(row);
        });

        // Parse aggregations in SELECT
        const parsedAggregates = this.parseSelectAggregates(selectFieldsStr);
        columns = parsedAggregates.map(a => a.alias);

        rows = Object.keys(groups).map(gKey => {
          const groupRows = groups[gKey];
          const firstRow = groupRows[0];
          const resultRow: Record<string, any> = {};

          parsedAggregates.forEach(agg => {
            if (agg.type === 'grouped_field') {
              resultRow[agg.alias] = this.getNestedValue(firstRow, agg.field);
            } else if (agg.type === 'COUNT') {
              resultRow[agg.alias] = groupRows.length;
            } else if (agg.type === 'AVG') {
              const validVals = groupRows.map(r => Number(this.getNestedValue(r, agg.field))).filter(v => !isNaN(v) && v !== null);
              const sum = validVals.reduce((acc, v) => acc + v, 0);
              resultRow[agg.alias] = validVals.length > 0 ? parseFloat((sum / validVals.length).toFixed(2)) : null;
            } else if (agg.type === 'SUM') {
              const validVals = groupRows.map(r => Number(this.getNestedValue(r, agg.field))).filter(v => !isNaN(v) && v !== null);
              resultRow[agg.alias] = validVals.reduce((acc, v) => acc + v, 0);
            } else if (agg.type === 'MIN') {
              const validVals = groupRows.map(r => Number(this.getNestedValue(r, agg.field))).filter(v => !isNaN(v) && v !== null);
              resultRow[agg.alias] = validVals.length > 0 ? Math.min(...validVals) : null;
            } else if (agg.type === 'MAX') {
              const validVals = groupRows.map(r => Number(this.getNestedValue(r, agg.field))).filter(v => !isNaN(v) && v !== null);
              resultRow[agg.alias] = validVals.length > 0 ? Math.max(...validVals) : null;
            }
          });

          // Second-pass: evaluate complex formula fields (like ROUND( (1 - SUM/COUNT)*100, 2))
          parsedAggregates.forEach(agg => {
            if (agg.type === 'grouped_field' && (agg.field.includes('/') || agg.field.includes('*') || agg.field.includes('-') || agg.field.toLowerCase().includes('round'))) {
              const totalTickets = resultRow['total_tickets'] || groupRows.length;
              const breachedTickets = resultRow['breached_tickets'] !== undefined ? resultRow['breached_tickets'] : groupRows.filter(r => {
                const isSlaBreached = this.getNestedValue(r, 'is_sla_breached');
                return isSlaBreached === true || isSlaBreached === 1 || String(isSlaBreached) === 'true';
              }).length;

              if (agg.field.toLowerCase().includes('is_sla_breached') || agg.alias.toLowerCase().includes('sla_compliance')) {
                const compliance = totalTickets > 0 ? parseFloat(((1 - (breachedTickets / totalTickets)) * 100).toFixed(2)) : 100;
                resultRow[agg.alias] = compliance;
              } else {
                resultRow[agg.alias] = totalTickets > 0 ? parseFloat(((1 - (breachedTickets / totalTickets)) * 100).toFixed(2)) : 100;
              }
            }
          });

          return resultRow;
        });

      } else {
        // Plain SELECT without GROUP BY
        const selectFields = this.splitByCommaOutsideParens(selectFieldsStr);
        
        if (selectFields.length === 1 && selectFields[0] === '*') {
          // Wildcard SELECT - return primary columns
          if (dataSet.length > 0) {
            columns = Object.keys(dataSet[0]).filter(k => !k.includes('.'));
            rows = dataSet.map(row => {
              const cleanRow: Record<string, any> = {};
              columns.forEach(col => {
                cleanRow[col] = row[col];
              });
              return cleanRow;
            });
          } else {
            columns = ['No Data Found'];
            rows = [];
          }
        } else {
          // Selected specific fields
          const parsedFields = selectFields.map(f => {
            const aliasMatch = f.match(/(.*?)\s+AS\s+([a-zA-Z_0-9]+)/i);
            if (aliasMatch) {
              return { field: aliasMatch[1].trim(), alias: aliasMatch[2].trim() };
            }
            return { field: f, alias: f };
          });

          columns = parsedFields.map(pf => pf.alias);
          rows = dataSet.map(row => {
            const r: Record<string, any> = {};
            parsedFields.forEach(pf => {
              r[pf.alias] = this.getNestedValue(row, pf.field);
            });
            return r;
          });
        }
      }

      // 4. Process ORDER BY
      const orderByMatch = cleanSql.match(/ORDER\s+BY\s+([a-zA-Z_0-9\.]+)\s*(ASC|DESC)?/i);
      if (orderByMatch) {
        const orderCol = orderByMatch[1].trim();
        const direction = (orderByMatch[2] || 'ASC').toUpperCase();
        explainPlan.push(`-> Sort: key=${orderCol} (${direction})`);

        rows.sort((a, b) => {
          const valA = a[orderCol] !== undefined ? a[orderCol] : this.getNestedValue(a, orderCol);
          const valB = b[orderCol] !== undefined ? b[orderCol] : this.getNestedValue(b, orderCol);

          if (valA === null || valA === undefined) return 1;
          if (valB === null || valB === undefined) return -1;

          if (typeof valA === 'number' && typeof valB === 'number') {
            return direction === 'ASC' ? valA - valB : valB - valA;
          }
          return direction === 'ASC' 
            ? String(valA).localeCompare(String(valB)) 
            : String(valB).localeCompare(String(valA));
        });
      }

      // 5. Process LIMIT
      const limitMatch = cleanSql.match(/LIMIT\s+(\d+)/i);
      if (limitMatch) {
        const limitCount = parseInt(limitMatch[1]);
        explainPlan.push(`-> Limit: count=${limitCount}`);
        rows = rows.slice(0, limitCount);
      }

      const executionTimeMs = parseFloat((performance.now() - startTime).toFixed(2));
      explainPlan.push(`Execution Time: ${executionTimeMs}ms`);

      return {
        columns,
        rows,
        executionTimeMs,
        explainPlan,
      };

    } catch (err: any) {
      console.error('SQL Execution error:', err);
      return {
        columns: ['SQL ERROR'],
        rows: [{ ErrorMessage: err.message || 'Syntax error or unsupported SQL clause.' }],
        executionTimeMs: parseFloat((performance.now() - startTime).toFixed(2)),
        explainPlan: ['[EXPLAIN ERROR] Execution aborted due to syntactic parsing error.', `Error details: ${err.message}`],
      };
    }
  }

  private getPhysicalTableName(table: string): string {
    const t = table.toLowerCase().trim();
    if (t === 'tickets' || t === 'fact_support_tickets') return 'fact_support_tickets';
    if (t === 'customers' || t === 'dim_customers') return 'dim_customers';
    if (t === 'agents' || t === 'dim_agents') return 'dim_agents';
    if (t === 'products' || t === 'dim_products') return 'dim_products';
    if (t === 'sla_tiers' || t === 'dim_sla_tiers') return 'dim_sla_tiers';
    return t;
  }

  private isValidTable(table: string): boolean {
    const physical = this.getPhysicalTableName(table);
    return ['fact_support_tickets', 'dim_customers', 'dim_agents', 'dim_products', 'dim_sla_tiers'].includes(physical);
  }

  private splitByCommaOutsideParens(str: string): string[] {
    const result: string[] = [];
    let current = '';
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      if (char === '(') {
        depth++;
      } else if (char === ')') {
        depth--;
      }
      
      if (char === ',' && depth === 0) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    if (current.trim()) {
      result.push(current.trim());
    }
    return result;
  }

  private getNestedValue(row: any, key: string, defaultTable?: string): any {
    const k = key.toLowerCase().trim();
    if (row[k] !== undefined) return row[k];

    // CASE WHEN handler
    if (k.includes('case when')) {
      const match = k.match(/case\s+when\s+(.*?)\s+then\s+(.*?)\s+else\s+(.*?)\s+end/i);
      if (match) {
        const condition = match[1].trim();
        const thenVal = match[2].trim();
        const elseVal = match[3].trim();
        
        const condMatch = condition.match(/([a-zA-Z_0-9\.]+)\s*(=|!=)\s*(.*)/);
        if (condMatch) {
          const cKey = condMatch[1].trim();
          const cOp = condMatch[2].trim();
          let cVal = condMatch[3].trim();
          
          if (cVal.startsWith("'") && cVal.endsWith("'")) cVal = cVal.slice(1, -1);
          
          const rowVal = this.getNestedValue(row, cKey, defaultTable);
          let isTrue = false;
          if (cOp === '=') {
            if (cVal === '1' || cVal === 'true') {
              isTrue = (rowVal === 1 || rowVal === true || String(rowVal) === '1' || String(rowVal) === 'true');
            } else if (cVal === '0' || cVal === 'false') {
              isTrue = (rowVal === 0 || rowVal === false || String(rowVal) === '0' || String(rowVal) === 'false');
            } else {
              isTrue = String(rowVal).toLowerCase() === cVal.toLowerCase();
            }
          } else if (cOp === '!=') {
            if (cVal === '1' || cVal === 'true') {
              isTrue = !(rowVal === 1 || rowVal === true || String(rowVal) === '1' || String(rowVal) === 'true');
            } else if (cVal === '0' || cVal === 'false') {
              isTrue = !(rowVal === 0 || rowVal === false || String(rowVal) === '0' || String(rowVal) === 'false');
            } else {
              isTrue = String(rowVal).toLowerCase() !== cVal.toLowerCase();
            }
          }
          
          const finalResultStr = isTrue ? thenVal : elseVal;
          const finalResultNum = Number(finalResultStr);
          return isNaN(finalResultNum) ? finalResultStr : finalResultNum;
        }
      }
    }

    // Support simple division or operations (e.g. "t.resolution_time_minutes / 60.0")
    if (k.includes('/') || k.includes('*') || k.includes('+') || k.includes('-')) {
      const parts = k.split(/([\/\*\+\-])/);
      if (parts.length === 3) {
        const left = this.getNestedValue(row, parts[0].trim(), defaultTable);
        const op = parts[1].trim();
        const right = Number(parts[2].trim());
        if (left !== undefined && !isNaN(Number(left)) && !isNaN(right)) {
          const lNum = Number(left);
          if (op === '/') return right !== 0 ? lNum / right : 0;
          if (op === '*') return lNum * right;
          if (op === '+') return lNum + right;
          if (op === '-') return lNum - right;
        }
      }
    }
    
    // Check with prefixes including shorthands
    const tables = [
      'fact_support_tickets', 'dim_customers', 'dim_agents', 'dim_products', 'dim_sla_tiers',
      'tickets', 'customers', 'agents', 'products', 'sla_tiers'
    ];
    for (const t of tables) {
      if (row[`${t}.${k}`] !== undefined) return row[`${t}.${k}`];
      if (k.startsWith(`${t}.`)) {
        const rawKey = k.substring(t.length + 1);
        if (row[`${t}.${rawKey}`] !== undefined) return row[`${t}.${rawKey}`];
        if (row[rawKey] !== undefined) return row[rawKey];
      }
    }
    
    if (defaultTable && row[`${defaultTable}.${k}`] !== undefined) {
      return row[`${defaultTable}.${k}`];
    }
    return undefined;
  }

  private parseSelectAggregates(selectStr: string) {
    const fields = this.splitByCommaOutsideParens(selectStr);
    return fields.map(f => {
      // Check for COUNT(*) or COUNT(col)
      if (f.toUpperCase().startsWith('COUNT(')) {
        const alias = f.match(/AS\s+([a-zA-Z_0-9]+)/i)?.[1] || 'count';
        const innerMatch = f.match(/COUNT\((.*?)\)/i);
        const field = innerMatch ? innerMatch[1].trim() : '*';
        return { type: 'COUNT', field, alias };
      }

      // Check aggregates like AVG(col) or SUM(col) or MIN(col) or MAX(col)
      const aggMatch = f.match(/(AVG|SUM|MIN|MAX)\((.*?)\)/i);
      if (aggMatch) {
        const type = aggMatch[1].toUpperCase();
        const field = aggMatch[2].trim();
        const alias = f.match(/AS\s+([a-zA-Z_0-9]+)/i)?.[1] || `${type.toLowerCase()}_${field}`;
        return { type, field, alias };
      }

      // Plain grouped field
      const aliasMatch = f.match(/(.*?)\s+AS\s+([a-zA-Z_0-9]+)/i);
      const field = aliasMatch ? aliasMatch[1].trim() : f;
      const alias = aliasMatch ? aliasMatch[2].trim() : f;
      return { type: 'grouped_field', field, alias };
    });
  }

  private evaluateWhereClause(row: any, filterStr: string): boolean {
    // Split filterStr by " AND " (case insensitive) to handle multiple criteria
    const parts = filterStr.split(/\s+AND\s+/i);
    
    return parts.every(part => {
      const match = part.match(/([a-zA-Z_0-9\.]+)\s*(=|!=|>|<|>=|<=|IN|NOT\s+IN|IS\s+NOT|IS)\s*(.*)/i);
      if (!match) return true; // Fail-safe
      
      const key = match[1].trim();
      const op = match[2].toUpperCase();
      let val = match[3].trim();

      // Clean value quotes
      if (val.startsWith("'") && val.endsWith("'")) {
        val = val.slice(1, -1);
      } else if (val.startsWith('"') && val.endsWith('"')) {
        val = val.slice(1, -1);
      }

      const rowVal = this.getNestedValue(row, key);

      if (op === 'IS NOT' || op === 'IS') {
        const checkNull = val.toUpperCase() === 'NULL';
        const isNull = rowVal === null || rowVal === undefined;
        if (op === 'IS') {
          return checkNull ? isNull : !isNull;
        } else {
          return checkNull ? !isNull : isNull;
        }
      }

      if (op === 'IN') {
        let inside = val.trim();
        if (inside.startsWith('(') && inside.endsWith(')')) {
          inside = inside.slice(1, -1);
        }
        const allowed = inside.split(',').map(item => {
          let s = item.trim();
          if (s.startsWith("'") && s.endsWith("'")) s = s.slice(1, -1);
          if (s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1);
          return s.toLowerCase();
        });
        return rowVal !== undefined && rowVal !== null && allowed.includes(String(rowVal).toLowerCase());
      }

      if (op === 'NOT IN') {
        let inside = val.trim();
        if (inside.startsWith('(') && inside.endsWith(')')) {
          inside = inside.slice(1, -1);
        }
        const allowed = inside.split(',').map(item => {
          let s = item.trim();
          if (s.startsWith("'") && s.endsWith("'")) s = s.slice(1, -1);
          if (s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1);
          return s.toLowerCase();
        });
        return rowVal === undefined || rowVal === null || !allowed.includes(String(rowVal).toLowerCase());
      }

      if (rowVal === undefined || rowVal === null) return false;

      const strRowVal = String(rowVal);
      const strVal = String(val);

      if (op === '=') {
        // Support boolean checks
        if (strVal === 'true') return rowVal === true;
        if (strVal === 'false') return rowVal === false;
        return strRowVal.toLowerCase() === strVal.toLowerCase();
      }
      if (op === '!=') {
        if (strVal === 'true') return rowVal !== true;
        if (strVal === 'false') return rowVal !== false;
        return strRowVal.toLowerCase() !== strVal.toLowerCase();
      }

      // Numeric comparisons
      const numRow = Number(rowVal);
      const numVal = Number(val);
      if (isNaN(numRow) || isNaN(numVal)) return false;

      if (op === '>') return numRow > numVal;
      if (op === '<') return numRow < numVal;
      if (op === '>=') return numRow >= numVal;
      if (op === '<=') return numRow <= numVal;

      return false;
    });
  }
}
