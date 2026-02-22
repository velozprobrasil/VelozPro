import Database from 'better-sqlite3';

const db = new Database('entregapro.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL, -- In a real app, this would be hashed
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS drivers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    is_online BOOLEAN DEFAULT false,
    status TEXT DEFAULT 'OFFLINE', -- OFFLINE, ONLINE, BUSY
    last_seen DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS wallet_balance (
    driver_id INTEGER PRIMARY KEY,
    balance REAL NOT NULL DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (driver_id) REFERENCES drivers (id)
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS wallet_ledger (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    driver_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    type TEXT NOT NULL, -- CREDIT, DEBIT
    description TEXT,
    transaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (driver_id) REFERENCES drivers (id)
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS pix_charge (
      id TEXT PRIMARY KEY,
      driver_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING', -- PENDING, PAID, EXPIRED
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      expires_at DATETIME,
      FOREIGN KEY (driver_id) REFERENCES drivers (id)
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS topups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      charge_id TEXT NOT NULL,
      driver_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      status TEXT NOT NULL, -- COMPLETED, FAILED
      completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (charge_id) REFERENCES pix_charge (id),
      FOREIGN KEY (driver_id) REFERENCES drivers (id)
  );
`);

console.log('Database initialized.');

export default db;
