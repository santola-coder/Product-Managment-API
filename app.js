// const express = require("express");
const morgan = require("morgan");
const express = require('express');
const cors = require('cors');


const app = express();
app.use(morgan("dev"));

app.use(cors());
app.use(express.json());

const productRoutes = require('./routes/productRoutes');
app.use('/products', productRoutes);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});