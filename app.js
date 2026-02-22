const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/db');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();

// Połączenie z bazą
connectDB();

// Ustawienia widoków
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Routes
app.use('/', appointmentRoutes);

// PORT dla Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`MedReserve działa na porcie ${PORT}`);
});