const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Token = require('../models/Token');

async function verifiedFunction(req, res, next) {
  // Gather the jwt access token from the request header
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.sendStatus(401); // if there isn't any token

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);

    const user = await User.findById(decoded._id);
    if(!user || user.tokenVersion !== decoded.tokenVersion){
      return res.status(401).send("Invalid token")
    }

    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(400).send('Invalid token');
  }
}

function checkAdmin(req, res, next) {
  // Gather the jwt access token from the request header

  if (req.user.role === 'admin') {
    return next();
  }
  return res.status(401).send('Unauthorized');
}

module.exports = { verifiedFunction, checkAdmin };
