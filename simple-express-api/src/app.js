const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'API працює' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
