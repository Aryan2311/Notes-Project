import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the Notes Backend!');
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});