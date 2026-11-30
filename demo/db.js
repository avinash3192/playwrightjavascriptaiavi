import Database from 'better-sqlite3';

const db = new Database('./demo/customer.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS Customers (
        CustomerID INTEGER PRIMARY KEY,
        CustomerName TEXT,
        Email TEXT,
        Status TEXT
    )
`);

db.prepare(`
    INSERT OR IGNORE INTO Customers
    (CustomerID, CustomerName, Email, Status)
    VALUES (?, ?, ?, ?)
`).run(101, 'John', 'john@gmail.com', 'Active');

export { db };