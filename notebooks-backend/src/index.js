import express from 'express';
import mongoose from 'mongoose';
const app = express();
const PORT = process.env.PORT;

app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.get('/api/notebooks/', (req, res) => {
  res.send('Welcome to the Notebooks Backend from Docker!');
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});