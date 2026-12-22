// Authentication Helpers
//
// Form validation and user-facing messages for Firebase Authentication errors.

import { FirebaseError } from 'firebase/app';
import isEmail from 'validator/lib/isEmail';
import isEmpty from 'validator/lib/isEmpty';

export interface SignupForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const authErrorMessages: Record<string, string> = {
  'auth/invalid-credential': 'Wrong credentials',
  'auth/invalid-login-credentials': 'Wrong credentials',
  'auth/wrong-password': 'Wrong credentials',
  'auth/user-not-found': 'Wrong credentials',
  'auth/email-already-in-use': 'Email has already been registered',
  'auth/invalid-email': 'Email is invalid',
  'auth/weak-password': 'Password should be at least 6 characters',
  'auth/too-many-requests': 'Too many attempts, please try again later',
  'auth/network-request-failed': 'Network error, please check your connection',
};

export const getAuthErrorMessage = (error: unknown) =>
  (error instanceof FirebaseError && authErrorMessages[error.code]) || 'Authentication failed, please try again';

export const validateSignupData = (data: SignupForm) => {
  const errors: string[] = [];

  if (isEmpty(data.email.trim()))
    errors.push('Email field cannot be empty');
  else if (!isEmail(data.email))
    errors.push('Email is invalid');

  if (isEmpty(data.firstName.trim()))
    errors.push('FirstName field cannot be empty');
  if (isEmpty(data.lastName.trim()))
    errors.push('LastName field cannot be empty');

  if (isEmpty(data.password) || isEmpty(data.confirmPassword))
    errors.push('Password field cannot be empty');
  else if (data.password.length < 6)
    errors.push('Password should be at least 6 characters');
  else if (data.password !== data.confirmPassword)
    errors.push('Passwords do not match');

  return errors;
};
