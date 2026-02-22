import { Router } from 'express';
import db from '../database';

const router = Router();

// Mock driver ID for now
const MOCK_DRIVER_ID = 1;

// Get wallet balance
router.get('/:driverId/balance', (req, res) => {
    const driverId = req.params.driverId;
    try {
        const stmt = db.prepare('SELECT balance FROM wallet_balance WHERE driver_id = ?');
        const result = stmt.get(driverId) as { balance: number } | undefined;
        res.json({ balance: result?.balance ?? 0 });
    } catch (error) {
        console.error('Failed to get wallet balance:', error);
        res.status(500).json({ error: 'Database error' });
    }
});

// Get transaction history
router.get('/:driverId/history', (req, res) => {
    const driverId = req.params.driverId;
    try {
        const stmt = db.prepare('SELECT amount, type, description, transaction_date FROM wallet_ledger WHERE driver_id = ? ORDER BY transaction_date DESC');
        const history = stmt.all(driverId);
        res.json(history);
    } catch (error) {
        console.error('Failed to get wallet history:', error);
        res.status(500).json({ error: 'Database error' });
    }
});

// Create mock wallet and transactions for testing
function createMockWalletData() {
    try {
        const balanceStmt = db.prepare('INSERT OR IGNORE INTO wallet_balance (driver_id, balance) VALUES (?, ?)');
        balanceStmt.run(MOCK_DRIVER_ID, 150.75);

        const ledgerStmt = db.prepare('INSERT OR IGNORE INTO wallet_ledger (id, driver_id, amount, type, description) VALUES (?, ?, ?, ?, ?)');
        ledgerStmt.run(1, MOCK_DRIVER_ID, 200, 'CREDIT', 'Recarga PIX');
        ledgerStmt.run(2, MOCK_DRIVER_ID, -49.25, 'DEBIT', 'Entrega #1234 - Comissão');
        console.log('Mock wallet data created or already exists.');
    } catch (error) {
        console.error('Failed to create mock wallet data:', error);
    }
}

createMockWalletData();

export default router;
