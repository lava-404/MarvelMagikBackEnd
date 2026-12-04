require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');

const questionsRoute = require('./routes/questionsRoute');
const SignupRoute = require('./routes/SignupRoute');
const SummaryRoute = require('./routes/SummaryRoute.js');

app.use(cors());
app.use(express.json());

app.use('/questions', questionsRoute);
app.use('/signup', SignupRoute);
app.use('/summary', SummaryRoute);

app.get('/', (req, res) => {
  res.send('Marvel Magik API is running');
});

const PORT = process.env.PORT || 5667;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message || err));
