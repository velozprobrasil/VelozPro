import { Router } from 'express';

const router = Router();

router.get('/', async (req, res) => {
    const { address } = req.query;

    if (!address || typeof address !== 'string') {
        return res.status(400).json({ error: 'Address query parameter is required.' });
    }

    try {
        // Using Nominatim for geocoding - requires a User-Agent header
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'EntregaProApp/1.0 (dev@entregapro.com)'
            }
        });

        if (!response.ok) {
            throw new Error(`Nominatim API failed with status ${response.status}`);
        }

        const data = await response.json();

        if (data.length === 0) {
            return res.status(404).json({ error: 'Address not found.' });
        }

        const { lat, lon } = data[0];
        res.json({ latitude: parseFloat(lat), longitude: parseFloat(lon) });

    } catch (error) {
        console.error('Geocoding error:', error);
        res.status(500).json({ error: 'Failed to geocode address.' });
    }
});

export default router;
