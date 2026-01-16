const axios = require("axios");
const https = require("https");

let sessionCookie = null;

// SAP usa certificado propio
const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

const sapClient = axios.create({
  baseURL: process.env.SAP_BASE_URL,
  httpsAgent,
  withCredentials: true,
});

// Login SAP
const login = async () => {
  if (sessionCookie) return sessionCookie;

  const res = await sapClient.post("/Login", {
    CompanyDB: process.env.SAP_COMPANY_DB,
    UserName: process.env.SAP_USERNAME,
    Password: process.env.SAP_PASSWORD,
  });

  sessionCookie = res.headers["set-cookie"];
  return sessionCookie;
};

// Health check SAP
const healthSAP = async () => {
  try {
    const res = await sapClient.post("/Login", {
      CompanyDB: process.env.SAP_COMPANY_DB,
      UserName: process.env.SAP_USERNAME,
      Password: process.env.SAP_PASSWORD,
    });

    return {
      login: "OK",
      cookies: res.headers["set-cookie"],
    };
  } catch (error) {
    console.error("SAP LOGIN STATUS:", error.response?.status);
    console.error("SAP LOGIN DATA:", error.response?.data);
    throw error;
  }
};

// Crear solicitud de compra
const createPurchaseRequest = async (payload) => {
  const cookies = await login();

  const res = await sapClient.post("/PurchaseRequests", payload, {
    headers: {
      Cookie: cookies.join(";"),
    },
  });

  return res.data;
};

module.exports = {
  healthSAP,
  createPurchaseRequest,
};