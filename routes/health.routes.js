const { Router } = require("express");
const { healthSAP } = require("../services/sap.service");

const router = Router();

router.get("/sap", async (req, res) => {
  try {
    // Seguridad
    if (req.headers["x-api-key"] !== process.env.INTERNAL_API_KEY) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const data = await healthSAP();

    res.json({
      status: "OK",
      sap: "CONNECTED",
      data,
    });
  } catch (error) {
    res.status(500).json({
      status: "ERROR",
      sap: "DISCONNECTED",
      message: error.message,
    });
  }
});

module.exports = router;