
const express = require('express');
const pool = require('./db');

const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Registration Backend is Running!');
});

// Database test route
app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT current_database()'
        );

        res.status(200).json({
            message: 'Database connected successfully!',
            database: result.rows[0].current_database
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
