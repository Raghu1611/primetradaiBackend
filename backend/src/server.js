const connectDB = require('./config/db');
const app = require('./app');

// Connect to database
connectDB();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`\x1b[36mServer running in ${process.env.NODE_ENV} mode on port ${PORT}\x1b[0m`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.error(`\x1b[31mError: ${err.message}\x1b[0m`);
    // Close server & exit process
    server.close(() => process.exit(1));
});
