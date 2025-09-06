require('dotenv').config();
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');


const app = express();
const USERS_URL = process.env.USERS_URL || 'http://users-service:3001';


app.get('/health', (_req, res) => res.json({ ok: true, service: 'gateway' }));


app.use('/api', createProxyMiddleware({
target: USERS_URL,
changeOrigin: true,
pathRewrite: { '^/api': '/api' }
}));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`api-gateway en :${PORT} -> ${USERS_URL}`));