import express from 'express';
import mongoose from 'mongoose';
import router from './route.js';
const app = express();
const PORT = process.env.PORT;

app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.use('/api/notes', router);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});