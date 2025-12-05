import express from 'express';

const app = express();

app.get('/test', (req, res) => {
  console.log("Test route reached");
  res.status(200).json({ message: "Test route working" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
