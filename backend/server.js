const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const {open} = require('sqlite');
const path = require('path');
const {v4: uuidv4} = require('uuid');
const cors = require('cors');

const port = 3000;
const dbPath = path.join(__dirname, 'irctc.db');

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

let db = null;

const initializeDbAndServer = async () => {
    try {
        db = await open({
            filename: dbPath,
            driver: sqlite3.Database
        });
        
    
        await db.exec(`
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                username TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                email TEXT UNIQUE,
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        await db.exec(`
            CREATE TABLE IF NOT EXISTS trains (
                id TEXT PRIMARY KEY,
                trainNumber TEXT UNIQUE NOT NULL,
                trainName TEXT NOT NULL,
                source TEXT NOT NULL,
                destination TEXT NOT NULL,
                departureTime TEXT NOT NULL,
                arrivalTime TEXT NOT NULL,
                totalSeats INTEGER NOT NULL,
                availableSeats INTEGER NOT NULL,
                fare REAL NOT NULL,
                createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        
        
        await db.exec(`
            CREATE TABLE IF NOT EXISTS bookings (
                id TEXT PRIMARY KEY,
                userId TEXT NOT NULL,
                trainId TEXT NOT NULL,
                passengerName TEXT NOT NULL,
                seatNumber TEXT NOT NULL,
                bookingDate DATETIME DEFAULT CURRENT_TIMESTAMP,
                status TEXT DEFAULT 'confirmed',
                fare REAL NOT NULL,
                FOREIGN KEY (userId) REFERENCES users(id),
                FOREIGN KEY (trainId) REFERENCES trains(id)
            )
        `);
        
        console.log('Database initialized successfully');
        
        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}/`);
        });
    }
    catch (e) {
        console.error(`DB Error: ${e.message}`);
        process.exit(1);
    }   
};

initializeDbAndServer();

app.post('/register', async (request, response) => {
    try {
        const {username, password, email} = request.body;
        
        if (!username || !password) {
            return response.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }
        
        const id = uuidv4();
        const selectUserQuery = `SELECT * FROM users WHERE username = ?`;
        const user = await db.get(selectUserQuery, [username]);
        
        if (user !== undefined) {
            return response.status(400).json({
                success: false,
                message: "User already exists"
            });
        }
        
        const insertUserQuery = `
            INSERT INTO users (id, username, password, email)
            VALUES (?, ?, ?, ?)
        `;
        
        await db.run(insertUserQuery, [id, username, password, email]);
        
        response.status(201).json({
            success: true,
            message: "User registered successfully",
            userId: id
        });
    } 
    catch (error) {
        console.error('Register error:', error);
        response.status(500).json({
            success: false,
            message: `Error: ${error.message}`
        });
    }
});

app.post('/login', async (request, response) => {
    try {
        const {username, password} = request.body;
        
        if (!username || !password) {
            return response.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }
        
        const selectUserQuery = `SELECT * FROM users WHERE username = ?`;
        const user = await db.get(selectUserQuery, [username]);

        if (user === undefined) {
            return response.status(401).json({
                success: false,
                message: "Invalid username"
            });
        }
        
        if (user.password === password) {
            return response.status(200).json({
                success: true,
                message: "Login successful",
                userId: user.id,
                username: user.username
            });
        } 
        else {
            return response.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }
    } 
    catch (error) {
        console.error('Login error:', error);
        response.status(500).json({
            success: false,
            message: `Error: ${error.message}`
        });
    }
});

app.get('/trains', async (request, response) => {
    try {
        const trains = await db.all(`SELECT * FROM trains`);
        response.status(200).json({
            success: true,
            data: trains
        });
    } 
    catch (error) {
        response.status(500).json({
            success: false,
            message: error.message
        });
    }
});


app.get('/trains/search', async (request, response) => {
    try {
        const {source, destination} = request.query;
        
        if (!source || !destination) {
            return response.status(400).json({
                success: false,
                message: "Source and destination are required"
            });
        }
        
        const query = `
            SELECT * FROM trains 
            WHERE source = ? AND destination = ?
        `;
        const trains = await db.all(query, [source, destination]);
        
        response.status(200).json({
            success: true,
            data: trains
        });
    } 
    catch (error) {
        response.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.get('/trains/:id', async (request, response) => {
    try {
        const {id} = request.params;
        const train = await db.get(`SELECT * FROM trains WHERE id = ?`, [id]);
        
        if (!train) {
            return response.status(404).json({
                success: false,
                message: "Train not found"
            });
        }
        
        response.status(200).json({
            success: true,
            data: train
        });
    } 
    catch (error) {
        response.status(500).json({
            success: false,
            message: error.message
        });
    }
});


app.post('/bookings', async (request, response) => {
    try {
        const {userId, trainId, passengerName, seatNumber} = request.body;
        
        if (!userId || !trainId || !passengerName || !seatNumber) {
            return response.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        
        const train = await db.get(`SELECT * FROM trains WHERE id = ?`, [trainId]);
        if (!train) {
            return response.status(404).json({
                success: false,
                message: "Train not found"
            });
        }
        
        if (train.availableSeats <= 0) {
            return response.status(400).json({
                success: false,
                message: "No seats available"
            });
        }
        
        const bookingId = uuidv4();
        const insertBookingQuery = `
            INSERT INTO bookings (id, userId, trainId, passengerName, seatNumber, fare)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        
        await db.run(insertBookingQuery, [bookingId, userId, trainId, passengerName, seatNumber, train.fare]);
        
        await db.run(
            `UPDATE trains SET availableSeats = availableSeats - 1 WHERE id = ?`,
            [trainId]
        );
        
        response.status(201).json({
            success: true,
            message: "Booking confirmed",
            bookingId: bookingId,
            fare: train.fare
        });
    } 
    catch (error) {
        console.error('Booking error:', error);
        response.status(500).json({
            success: false,
            message: `Error: ${error.message}`
        });
    }
});

app.get('/bookings/:userId', async (request, response) => {
    try {
        const {userId} = request.params;
        
        const query = `
            SELECT b.*, t.trainName, t.source, t.destination, t.departureTime
            FROM bookings b
            JOIN trains t ON b.trainId = t.id
            WHERE b.userId = ?
        `;
        
        const bookings = await db.all(query, [userId]);
        
        response.status(200).json({
            success: true,
            data: bookings
        });
    } 
    catch (error) {
        response.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.delete('/bookings/:bookingId', async (request, response) => {
    try {
        const {bookingId} = request.params;
        
        const booking = await db.get(`SELECT * FROM bookings WHERE id = ?`, [bookingId]);
        
        if (!booking) {
            return response.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }
        
        await db.run(`DELETE FROM bookings WHERE id = ?`, [bookingId]);
    
        await db.run(
            `UPDATE trains SET availableSeats = availableSeats + 1 WHERE id = ?`,
            [booking.trainId]
        );
        
        response.status(200).json({
            success: true,
            message: "Booking cancelled successfully"
        });
    } 
    catch (error) {
        response.status(500).json({
            success: false,
            message: error.message
        });
    }
});



module.exports = app;