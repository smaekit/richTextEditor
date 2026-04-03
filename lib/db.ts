import { Database } from "bun:sqlite";
import path from "path";

type BindParam = string | number | boolean | null;

let _db: Database | null = null;

export function getDb(): Database {
  if (!_db) {
    _db = new Database(path.join(process.cwd(), "data/app.db"));
    _db.exec("PRAGMA journal_mode = WAL;");
    _db.exec("PRAGMA foreign_keys = ON;");
  }
  return _db;
}

export function dbQuery<T extends Record<string, unknown>>(
  sql: string,
  params: BindParam[] = []
): T[] {
  return getDb().query<T, BindParam[]>(sql).all(params);
}

export function dbGet<T extends Record<string, unknown>>(
  sql: string,
  params: BindParam[] = []
): T | null {
  return getDb().query<T, BindParam[]>(sql).get(params);
}

export function dbRun(sql: string, params: BindParam[] = []): void {
  getDb()
    .query(sql)
    .run(...params);
}
