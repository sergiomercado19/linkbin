const { admin, db } = require('../utils/admin');
const { validateProfileData } = require('../utils/validators');
const { authError, userError } = require('../utils/errors');

/**
 * Gets a single user's account information
 * @param   {String} request.user.email Email is passed in during authentication.
 * @return  {User} user.data() - All data related to a user, stored in the database.
 */
exports.getUser = async (request, response) => {
  let userData = {};

  try {
    const user = await db.collection('users').doc(request.user.email).get();
    if (user.exists) {
      userData.userCredentials = user.data();
      return response.json(userData);
    } else {
      return response.status(404).json({ errors: [authError.notFound] });
    }
  } catch (err) {
    console.error(err);
    return response.status(500).json({ errors: [userError.lookupFail] });
  }
}

/**
 * Creates the profile of a user who has just signed up with Firebase Authentication.
 * If the profile can't be created, the new account is deleted so the user can sign up again.
 * @param   {String} request.user.uid User ID from the verified ID token.
 * @param   {String} request.user.email Email from the verified ID token.
 * @param   {String} request.body.firstName First name from form data.
 * @param   {String} request.body.lastName Last name from form data.
 * @return  {String} email - Email linked to this user.
 */
exports.createUser = async (request, response) => {
  const { uid: userId, email } = request.user;
  const profile = {
    firstName: request.body.firstName,
    lastName: request.body.lastName,
  };

  // Compensates the signup by deleting the Firebase Authentication account
  const rollback = async (status, errors) => {
    await admin.auth().deleteUser(userId).catch(() => errors.push(userError.sagaCompFail));
    return response.status(status).json({ errors });
  };

  try {
    const user = await db.collection('users').doc(email).get();
    if (user.exists) {
      // Never delete the account of a user who already has a profile
      if (user.data().userId === userId) return response.status(409).json({ errors: [userError.profileExists] });
      return rollback(409, [userError.takenEmail]);
    }

    const { errors, valid } = validateProfileData(profile);
    if (!valid) return rollback(400, errors);

    const userCredentials = {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email,
      createdAt: new Date().toISOString(),
      userId
    };
    await db.collection('users').doc(email).set(userCredentials);
    return response.status(201).json({ email });
  } catch (error) {
    console.error(error);
    return rollback(500, [userError.signupFailDb]);
  }
};
