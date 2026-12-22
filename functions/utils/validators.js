// Data validators
//
// These helper functions validate forms (e.g. signup).

const { userError } = require('./errors');

const isEmpty = (string) => {
  return !string || string.trim() === '';
};

exports.validateProfileData = (data) => {
  let errors = [];

  if (isEmpty(data.firstName))
    errors.push(userError.emptyFirstName);
  if (isEmpty(data.lastName))
    errors.push(userError.emptyLastName);

  return {
    errors,
    valid: errors.length === 0
  };
};
