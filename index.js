const express = require('express');
const cors = require('cors');
const stokKitabRoutes = require('./routes/stokKitabRoutes');
const penerimaRoutes = require('./routes/penerimaRoutes');
const pembagianKitabRoutes = require('./routes/pembagianKitabRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/stok-kitab', stokKitabRoutes);
app.use('/api/penerima', penerimaRoutes);
app.use('/api/pembagian-kitab', pembagianKitabRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});