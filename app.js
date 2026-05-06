import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import GLOBALS from './app-config/constants.js';
import middleware from './middleware/headerValidator.js';

// Connect to MongoDB
import './app-config/database.js';

// Routes
import authRoute from './modules/v1/auth/route/authRoute.js';
import taskRoute from './modules/v1/task/route/taskRoute.js';

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());

// Middlewares
app.use(middleware.extractHeaderLanguage);
app.use(middleware.validateHeaderApiKey);
app.use(middleware.validateHeaderToken);

// API Routes
app.use('/api/v1/auth/', authRoute);
app.use('/api/v1/task/', taskRoute);

try {
    app.listen(GLOBALS.PORT);
    console.log('✅ Server running on PORT:', GLOBALS.PORT);
} catch (err) {
    console.log('❌ Failed to start server:', err);
}
