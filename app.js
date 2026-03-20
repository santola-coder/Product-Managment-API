const express = require("express");
const morgan = require("morgan");

const cors = require("cors");

// import router into app.js  handle

const productRoutes = require("./routes/productRoute");

const { testConnection } = require("./config/db");

const { pool } = require("./config/db");

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
/*
  test db method connection 
*/
testConnection();

const port = 3000;

app.use('/product', productRoutes);
app.listen(port, () => {
  console.log("Server running on port 3000");
});
