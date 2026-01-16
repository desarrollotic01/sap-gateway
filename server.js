require("dotenv").config({
  path: process.env.ENV_PATH,
});

const app = require("./app");

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("SAP Gateway corriendo en puerto", PORT);
});