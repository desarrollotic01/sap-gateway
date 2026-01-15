const axios = require("axios");

let session = null;

const login = async () => {
  if (session) return session;

  const response = await axios.post(
    `${process.env.SAP_BASE_URL}/Login`,
    {
      CompanyDB: process.env.SAP_COMPANY_DB,
      UserName: process.env.SAP_USERNAME,
      Password: process.env.SAP_PASSWORD,
    },
    { withCredentials: true }
  );

  session = response.headers["set-cookie"];
  return session;
};

const post = async (endpoint, data) => {
  const cookies = await login();

  return axios.post(
    `${process.env.SAP_BASE_URL}/${endpoint}`,
    data,
    {
      headers: {
        Cookie: cookies.join(";"),
      },
    }
  );
};

module.exports = {
  post,
};
