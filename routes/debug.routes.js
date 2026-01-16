const { Router } = require("express");
const router = Router();

router.get("/env", (req, res) => {
  res.json({
    ENV_PATH: process.env.ENV_PATH,
    INTERNAL_API_KEY: process.env.INTERNAL_API_KEY,
    PORT: process.env.PORT,
  });
});

module.exports = router;