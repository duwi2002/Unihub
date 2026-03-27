import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/eventmanagement_db.js';
import authRoutes from './routes/eventmanagement_authRoutes.js';
import eventRoutes from './routes/eventmanagement_eventRoutes.js';
import registrationRoutes from './routes/eventmanagement_registrationRoutes.js';

import notificationRoutes from './routes/eventmanagement_notificationRoutes.js';
import analyticsRoutes from './routes/eventmanagement_analyticsRoutes.js';
import auditRoutes from './routes/eventmanagement_auditRoutes.js';
import riskRoutes from './routes/eventmanagement_riskRoutes.js';
import overrideRoutes from './routes/eventmanagement_overrideRoutes.js';

import startReminderScheduler from './services/eventmanagement_reminderScheduler.js';
import startBoostModeScheduler from './services/eventmanagement_boostModeScheduler.js';

dotenv.config();

// Connect to database
connectDB();

// Start Background Jobs
startReminderScheduler();
startBoostModeScheduler();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/risk', riskRoutes);
app.use('/api/overrides', overrideRoutes);

// Basic route
app.get('/', (req, res) => {
    res.send('Event Management API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
