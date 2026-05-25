import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import path from 'path'
import * as schema from '../db/schema'

const DB_PATH = path.join(process.cwd(), 'complibot.db')
const sqlite = new Database(DB_PATH)
const db = drizzle(sqlite, { schema })

migrate(db, { migrationsFolder: path.join(process.cwd(), 'db/migrations') })
console.log(`[db-setup] Database ready: ${DB_PATH}`)
sqlite.close()
