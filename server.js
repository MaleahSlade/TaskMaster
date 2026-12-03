import 'dotenv/config';
import express from 'express';
import connectDB from './config/connection.js';
import apiRoutes from './routes/api/index.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use('/api', apiRoutes);

// One error handler for every route (Express 5 sends async errors here)
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.status && err.status < 500) {
    return res.status(err.status).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong.' });
});

connectDB()
  .then(() => {
    console.log('Maleah is connected to MongoDB');
    app.listen(PORT, () => console.log(`Maleah's server is running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
