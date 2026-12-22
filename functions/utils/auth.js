// Authentication Middleware
//
// The frontend signs users in with Firebase Authentication and sends
// the resulting ID token as a Bearer token on every request.

const { admin, db } = require('./admin');
const { authError } = require('../utils/errors');

/**
 * Verifies the request's ID token and stores the decoded token in `request.user`.
 * Use this for requests made by users who may not have a profile in the database yet.
 */
const verifyToken = async (request, response, next) => {
  const { authorization } = request.headers;
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return response.status(403).json({ errors: [authError.unauth] });
  }

  try {
    request.user = await admin.auth().verifyIdToken(authorization.split('Bearer ')[1]);
    return next();
  } catch (err) {
    console.error('Error while verifying token', err);
    return response.status(403).json({ errors: [authError.invalidToken] });
  }
};

/**
 * Verifies the request's ID token and requires the user to have a profile in the database.
 */
const auth = (request, response, next) => {
  return verifyToken(request, response, async () => {
    try {
      const userData = await db.collection('users').where('userId', '==', request.user.uid).limit(1).get();
      if (userData.empty) {
        return response.status(403).json({ errors: [authError.notFound] });
      }
      // Store user's email to be used by API handlers
      request.user.email = userData.docs[0].data().email;
      return next();
    } catch (err) {
      console.error('Error while looking up user', err);
      return response.status(403).json({ errors: [authError.invalidToken] });
    }
  });
};

module.exports = { auth, verifyToken };
