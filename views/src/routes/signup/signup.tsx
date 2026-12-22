import React, { useState } from 'react';
import { Link, Redirect } from "react-router-dom";
import isEmail from 'validator/lib/isEmail';
import isEmpty from 'validator/lib/isEmpty';

import { useStyles } from './signup-styles';
import {
  Avatar, Button, CssBaseline, TextField, Grid, Typography,
  Container, CircularProgress, Snackbar, Link as LinkStyle
} from '@material-ui/core';
import {
  PersonAddOutlined as SignupIcon
} from '@material-ui/icons';
import {
  Alert
} from '@material-ui/lab';

import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import apiClient from 'utils/apiClient';
import { auth } from 'utils/firebase';
import { getAuthErrorMessage, validateSignupData } from 'utils/auth';
import { startSession, getSession } from 'utils/session';

function Signup() {
  const [isLoading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isErrorOpen, setErrorOpen] = useState(false);
  
  // Form data
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleCloseError = () => {
    setErrorOpen(false);
  };

  const showErrors = (errors: string[]) => {
    setErrors(errors);
    setErrorOpen(true);
    setLoading(false);
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    const validationErrors = validateSignupData({
      firstName, lastName, email,
      password, confirmPassword
    });
    if (validationErrors.length > 0) return showErrors(validationErrors);

    setLoading(true);
    let userCred;
    try {
      userCred = await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error(error);
      return showErrors([getAuthErrorMessage(error)]);
    }

    try {
      const res = await apiClient.createUser(firstName, lastName);
      if (res.ok) return startSession(res.data.email);
      // The backend deletes the new account when it can't create the profile
      await signOut(auth);
      showErrors(res.data.errors);
    } catch (error) {
      console.error(error);
      // Remove the account so the user can try signing up again
      await userCred.user.delete().catch(console.error);
      showErrors(['Failed to create your account, please try again']);
    }
  };

  const classes = useStyles();

  if (getSession.isLoggedIn()) {
    // Make this page unviewable when logged in
    return <Redirect to="/me/boards" />
  } else {
    return (
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <div className={classes.paper}>
          <Avatar className={classes.avatar}>
            <SignupIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign Up
          </Typography>

          {/* Form */}
          <form className={classes.form} noValidate>
            <Grid container spacing={2}>
              {/* First name */}
              <Grid item xs={12} sm={6}>
                <TextField variant="outlined" fullWidth required
                  type="text" name="firstName" autoComplete="firstName" label="First Name"
                  onChange={(e) => setFirstName(e.target.value)}
                  error={firstName !== '' && isEmpty(firstName)}
                />
              </Grid>

              {/* Last name */}
              <Grid item xs={12} sm={6}>
                <TextField variant="outlined" fullWidth required
                  type="text" name="lastName" autoComplete="lastName" label="Last Name"
                  onChange={(e) => setLastName(e.target.value)}
                  error={lastName !== '' && isEmpty(lastName)}
                />
              </Grid>

              {/* Email */}
              <Grid item xs={12}>
                <TextField variant="outlined" fullWidth required
                  type="email" name="email" autoComplete="email" label="Email Address"
                  onChange={(e) => setEmail(e.target.value)}
                  error={email !== '' && !isEmail(email)}
                />
              </Grid>

              {/* Password */}
              <Grid item xs={12}>
                <TextField variant="outlined" fullWidth required
                  type="password" name="password" autoComplete="password" label="Password"
                  onChange={(e) => setPassword(e.target.value)}
                  error={password !== '' && isEmpty(password)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField variant="outlined" fullWidth required
                  type="password" name="confirmPassword" autoComplete="password2" label="Confirm Password"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </Grid>
            </Grid>

            <Button variant="contained" type="submit" color="primary" fullWidth
              className={classes.submit}
              onClick={handleSubmit}
              disabled={isLoading || !firstName || !lastName || !email || !password || !confirmPassword}
            >
              Sign Up
              {isLoading && <CircularProgress size={30} className={classes.progess} />}
            </Button>

            {/* Tail */}
            <Grid container justify="flex-end">
              <Grid item>
                <LinkStyle component={Link} to="/login" variant="body2">
                  {"Already have an account? Sign in"}
                </LinkStyle>
              </Grid>
            </Grid>
          </form>

          {/* Error message popup */}
          <Snackbar open={isErrorOpen} autoHideDuration={5000} onClose={handleCloseError}>
            <Alert elevation={6} variant="filled" onClose={handleCloseError} severity="error" >
              {errors.map((error) => (
                <Typography key={error}>
                  {error}
                </Typography>
              ))}
            </Alert>
          </Snackbar>
        </div>
      </Container>
    );
  }
}

export default Signup;
