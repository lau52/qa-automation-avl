require('dotenv').config();

const required = ['BASE_URL', 'API_USERNAME', 'API_PASSWORD'];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  throw new Error(`Faltan variables en .env: ${missing.join(', ')}`);
}

module.exports = {
  baseURL: process.env.BASE_URL,
  username: process.env.API_USERNAME,
  password: process.env.API_PASSWORD,
  maxResponseMs: Number(process.env.MAX_RESPONSE_MS || 1500),
};
