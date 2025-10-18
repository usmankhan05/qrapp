const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
let sharedText = '';

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/submit', (req, res) => {
  sharedText = req.body.text || '';
  res.sendStatus(200);
});

app.get('/text', (req, res) => {
  res.json({ text: sharedText });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
