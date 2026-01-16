const express = require("express");
const cors = require("cors");

const purchaseRequestRoutes = require("./routes/purchaseRequest.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/purchase-requests", purchaseRequestRoutes);
app.use("/health", require("./routes/health.routes"));
app.use("/debug", require("./routes/debug.routes"));
app.get("/", (req, res) => {
  res.status(200).send("SAP Gateway ONLINE");
});

app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "gateway" });
});
module.exports = app;
