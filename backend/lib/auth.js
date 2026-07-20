const jwt = require('jsonwebtoken');

// getUserFromToken('Bearer <jwt>') -> { id, email }
async function getUserFromToken(authorizationHeader) {
  const token = (authorizationHeader || '').replace('Bearer ', '');
  const payload = jwt.verify(token, process.env.JWT_SECRET);
  return { id: payload.sub, email: payload.email };
}

module.exports = { getUserFromToken };
