
require("dotenv").config();

const connection = {
  host: process.env.host,
  port: process.env.port,
  username: "default",
  password: process.env.password,
  tls: {},
};

module.exports = { connection };
