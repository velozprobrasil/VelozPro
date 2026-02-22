import { Router } from 'express';
import db from '../database';

const router = Router();

// Mock driver ID for now
const MOCK_DRIVER_ID = 1;

router.post('/:id/status', (req, res) => {
    const { isOnline } = req.body;
    const driverId = req.params.id;

    if (typeof isOnline !== 'boolean') {
        return res.status(400).json({ error: 'Invalid isOnline status' });
    }

    try {
        const stmt = db.prepare('UPDATE drivers SET is_online = ?, status = ?, last_seen = CURRENT_TIMESTAMP WHERE id = ?');
        const status = isOnline ? 'ONLINE' : 'OFFLINE';
        const info = stmt.run(isOnline ? 1 : 0, status, driverId);

        if (info.changes === 0) {
            return res.status(404).json({ error: 'Driver not found' });
        }

        res.json({ success: true, isOnline });
    } catch (error) {
        console.error('Failed to update driver status:', error);
        res.status(500).json({ error: 'Database error' });
    }
});

// We'll also need a way to create a mock driver for testing
function createMockDriver() {
    try {
        // Using INSERT OR IGNORE to prevent errors on subsequent runs
        const userStmt = db.prepare('INSERT OR IGNORE INTO users (id, name, email, password) VALUES (?, ?, ?, ?)');
        userStmt.run(1, 'Test Driver', 'driver@test.com', 'password');

        const driverStmt = db.prepare('INSERT OR IGNORE INTO drivers (id, user_id) VALUES (?, ?)');
        driverStmt.run(MOCK_DRIVER_ID, 1);
        console.log('Mock driver created or already exists.');
    } catch (error) {
        console.error('Failed to create mock driver:', error);
    }
}

createMockDriver();

export default router;
