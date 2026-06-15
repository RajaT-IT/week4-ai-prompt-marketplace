const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const promptRoutes = require('./routes/promptRoutes');
app.use('/api/prompts', promptRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`AI Marketplace Server Running on Port ${PORT}`);
});