const express = require('express');
const app = express();
 
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!', time: new Date().toISOString() });
});
 
app.get('/health', (req, res) => res.send('OK'));
 
app.listen(5000, '0.0.0.0', () => console.log('Backend running on port 5000'));
