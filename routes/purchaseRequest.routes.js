const express = require("express");
const router = express.Router();
const controller = require("../controllers/purchaseRequest.controller");
const authInternal = require("../middlewares/auth.internal");

router.post("/", authInternal, controller.createPurchaseRequest);

module.exports = router;
