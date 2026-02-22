import { Router } from 'express';
import db from '../database';
import { randomUUID } from 'crypto';

const router = Router();

// Create a PIX charge
router.post('/pix-charge', (req, res) => {
    const { driverId, amount } = req.body;

    if (!driverId || !amount || amount <= 0) {
        return res.status(400).json({ error: 'Driver ID and a positive amount are required.' });
    }

    try {
        const chargeId = `pix_${randomUUID()}`;
        const expiresAt = new Date(Date.now() + 3600 * 1000).toISOString(); // Expires in 1 hour

        const stmt = db.prepare('INSERT INTO pix_charge (id, driver_id, amount, expires_at) VALUES (?, ?, ?, ?)');
        stmt.run(chargeId, driverId, amount, expiresAt);

        // In a real app, this would be a proper EMV QR code payload
        const qrCodePayload = `mock-qr-code-for-${chargeId}`;

        res.status(201).json({ chargeId, qrCodePayload, expiresAt });
    } catch (error) {
        console.error('Failed to create PIX charge:', error);
        res.status(500).json({ error: 'Database error' });
    }
});

// Simulate PIX payment confirmation
router.post('/confirm-pix', (req, res) => {
    const { chargeId } = req.body;

    if (!chargeId) {
        return res.status(400).json({ error: 'Charge ID is required.' });
    }

    try {
        const chargeStmt = db.prepare('SELECT * FROM pix_charge WHERE id = ?');
        const charge = chargeStmt.get(chargeId) as { id: string; driver_id: number; amount: number; status: string };

        if (!charge || charge.status !== 'PENDING') {
            return res.status(404).json({ error: 'Pending charge not found or already processed.' });
        }

        // Use a transaction to ensure all or nothing
        db.transaction(() => {
            // 1. Update pix_charge status
            const updatePixStmt = db.prepare('UPDATE pix_charge SET status = ? WHERE id = ?');
            updatePixStmt.run('PAID', chargeId);

            // 2. Create a topup record
            const insertTopupStmt = db.prepare('INSERT INTO topups (charge_id, driver_id, amount, status) VALUES (?, ?, ?, ?)');
            insertTopupStmt.run(charge.id, charge.driver_id, charge.amount, 'COMPLETED');

            // 3. Add credit to wallet ledger
            const insertLedgerStmt = db.prepare('INSERT INTO wallet_ledger (driver_id, amount, type, description) VALUES (?, ?, ?, ?)');
            insertLedgerStmt.run(charge.driver_id, charge.amount, 'CREDIT', `Recarga via PIX: ${charge.id}`);

            // 4. Update driver's balance
            const updateDriverStmt = db.prepare('UPDATE drivers SET balance = balance + ? WHERE id = ?');
            updateDriverStmt.run(charge.amount, charge.driver_id);
        })();

        res.status(200).json({ message: 'Payment confirmed successfully.' });

    } catch (error) {
        console.error('Failed to confirm PIX payment:', error);
        res.status(500).json({ error: 'Database error during payment confirmation' });
    }
});

export default router;
