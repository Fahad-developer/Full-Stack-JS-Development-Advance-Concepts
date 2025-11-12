const express = require('express');
const userRoutes = require('./userRoutes');
const app = express();

app.use('/', userRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
