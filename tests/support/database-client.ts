import { Pool } from 'pg';
import type { QueryResult } from 'pg';

export class DatabaseClient {
  private readonly pool: Pool;

  constructor(connectionString = process.env.DATABASE_URL) {
    if (!connectionString) {
      throw new Error('DATABASE_URL must be set before connecting to the database.');
    }

    this.pool = new Pool({ connectionString });
  }

  query(
    sql: string,
    parameters: unknown[] = [],
  ): Promise<QueryResult<Record<string, unknown>>> {
    return this.pool.query<Record<string, unknown>>(sql, parameters);
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
