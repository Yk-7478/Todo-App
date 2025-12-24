declare module '@neondatabase/serverless' {
  export type QueryResultRow = any;
  export type QueryResult<T = any> = any;
  export type PoolClient = any;

  export interface PoolOptions {
    connectionString?: string;
    // allow other options
    [key: string]: any;
  }

  export class Pool {
    constructor(opts?: PoolOptions);
    connect(): Promise<PoolClient>;
    query<T = any>(sql: string, params?: any[]): Promise<QueryResult<T>>;
    // other minimal members
  }

  export type Client = PoolClient;
}
