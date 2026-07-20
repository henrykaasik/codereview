const express = require('express');

const app = express();

app.use(express.json());

app.use('/api/orders', require('./routes/orders'));

app.get('/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API listening on ${PORT}`));

module.exports = app;
