const path = require('path');
const express = require('express');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = Number(process.env.PORT) || 4100;
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');

app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello from the Express server!'
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    ok: true,
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

app.use(express.static(clientDistPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
