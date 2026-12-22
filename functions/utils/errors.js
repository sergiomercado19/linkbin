// API error library
//
// These descriptive error messages are made to be displayed
// in the frontend during a failed validation.

exports.boardError = {
  invalidId: 'Invalid board ID',
  createFail: 'Database failed to create board',
  deleteFail: 'Database failed to delete board',
  lookupFail: 'Database failed to get board',
  userQueryFail: 'Database failed to get user\'s boards',
};

exports.linkError = {
  invalidUrl: 'Invalid link URL',
  emptyUrl: 'URL field cannot be empty',
  puppeteer: 'Puppeteer failed to get preview',
  insertFail: 'Database failed to insert link',
  removeFail: 'Database failed to remove link',
};

exports.authError = {
  unauth: 'Unauthorized',
  notFound: 'User not found',
  invalidToken: 'Invalid token',
};

exports.userError = {
  lookupFail: 'Database failed to lookup user',
  signupFailDb: 'Database service failed to register user',
  sagaCompFail: 'Failed to compensate saga transaction, user is in inconsistent state',
  takenEmail: 'Email has already been registered',
  profileExists: 'User profile already exists',
  emptyFirstName: 'FirstName field cannot be empty',
  emptyLastName: 'LastName field cannot be empty',
};
