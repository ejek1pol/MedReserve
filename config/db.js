const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Połączono z MongoDB Atlas');
    } catch (err) {
        console.error('Błąd bazy:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;