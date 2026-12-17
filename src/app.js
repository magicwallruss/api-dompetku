const express = require('express');
const cors = require('cors');

const { requireAuth } = require('./middleware/auth');
const { loginLimiter } = require('./middleware/rateLimit');
const { errorHandler } = require('./middleware/errorHandler');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const authHandler = require('./handlers/authHandler');
const transaksiHandler = require('./handlers/transaksiHandler');

const app = express();

app.use(cors());
app.use(express.json());

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// auth
app.post('/api/auth/register', authHandler.register);
app.post('/api/auth/login', loginLimiter, authHandler.login);

// profile
app.get('/api/profile', requireAuth, authHandler.profile);

// CRUD transaksi
app.get('/api/transaksi', requireAuth, transaksiHandler.list);
app.post('/api/transaksi', requireAuth, transaksiHandler.create);
app.put('/api/transaksi/:id', requireAuth, transaksiHandler.update);
app.delete('/api/transaksi/:id', requireAuth, transaksiHandler.remove);

app.get('/healthz', (req, res) => res.sendStatus(200));

app.use(errorHandler);

module.exports = app;