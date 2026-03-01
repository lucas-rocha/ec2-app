const express = require('express');
const app = express();
const PORT = 80;

app.use(express.json());

// Simple endpoint
app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello from Node.js API!',
    timestamp: new Date(),
    status: 'success'
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
