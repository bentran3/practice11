const express = require('express');
const app = express();

// home page so the main link shows something
app.get('/', (req, res) => {
  res.send('My app is live!');
});

// GET route
app.get('/api/message', (req, res) => {
  res.json({
    message: 'Hello from your first Express app'
  });
});

// render gives us a port, if not we just use 3000
const port = process.env.PORT || 3000;

// Start server
app.listen(port, () => {
  console.log('Server is running on port ' + port);
});