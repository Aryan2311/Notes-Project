import express from 'express';
import mongoose from 'mongoose';
import router from './routes.js';
const app = express();
const PORT = process.env.PORT;

app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.use('/api/notebooks', router);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});