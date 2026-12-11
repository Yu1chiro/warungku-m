// Server statis sederhana. Semua data produk disimpan di localStorage browser (tanpa database).
require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// /dashboard -> halaman pengarah ke panel admin di dalam SPA
app.get('/dashboard', (_req, res) => res.sendFile(path.join(__dirname, 'dashboard.html')));

app.listen(PORT, () => console.log(`Warung Digital jalan di http://localhost:${PORT}`));
