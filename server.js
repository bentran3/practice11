const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('My app is live!');
});

app.get('/api/message', (req, res) => {
  res.json({
    message: process.env.GREETING || 'Hello'
  });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log('Server is running on port ' + port);
});
