import express from 'express';
import { db } from './db.js';

const app = express();

app.get('/customers/:id', (req, res) => {
    const customer = db.prepare(
        'SELECT * FROM Customers WHERE CustomerID = ?'
    ).get(req.params.id);

    if (!customer) {
        return res.status(404).send('Customer not found');
    }

    res.send(`
        <h1>Customer Details</h1>
        <p data-testid="customerId">${customer.CustomerID}</p>
        <p data-testid="customerName">${customer.CustomerName}</p>
        <p data-testid="email">${customer.Email}</p>
        <p data-testid="status">${customer.Status}</p>
    `);
});

app.listen(3000, '127.0.0.1', () => {
    console.log('Server running at http://127.0.0.1:3000');
});