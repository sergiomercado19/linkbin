// Session Management
// 
// These functions are the foundation of Linkbin's
// state/session management. Firebase Authentication keeps the
// user signed in, while the email is cached for synchronous checks.

import { signOut } from 'firebase/auth';
import { auth } from './firebase';

export const getSession = { 
  isLoggedIn: () => localStorage.getItem('Email') !== null,
  email: () => localStorage.getItem('Email'),
};

// Returns a fresh ID token for the signed in user, or null if signed out
export const getToken = async () => {
  await auth.authStateReady();
  return auth.currentUser ? auth.currentUser.getIdToken() : null;
};

export const startSession = (email: string) => {
  localStorage.setItem('Email', email);
  window.location.reload();
};

export const endSession = async () => {
  await signOut(auth).catch(console.error);
  // 'AuthToken' was used by sessions created before Firebase Authentication moved to the frontend
  localStorage.removeItem('AuthToken');
  localStorage.removeItem('Email');
  window.location.reload();
};
