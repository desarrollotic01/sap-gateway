const express = require("express");
const cors = require("cors");

const purchaseRequestRoutes = require("./routes/purchaseRequest.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/purchase-requests", purchaseRequestRoutes);

module.exports = app;
