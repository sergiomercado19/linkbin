import React, { useState } from 'react';
import { Link, Redirect } from "react-router-dom";
import isEmail from 'validator/lib/isEmail';
import isEmpty from 'validator/lib/isEmpty';

import { useStyles } from './login-styles';
import {
  Avatar, Button, CssBaseline, TextField, Typography, Grid,
  Container, CircularProgress, Snackbar, Link as LinkStyle
} from '@material-ui/core';
import {
  LockOutlined as LockOutlinedIcon 
} from '@material-ui/icons';
import {
  Alert
} from '@material-ui/lab';

import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import apiClient from 'utils/apiClient';
import { auth } from 'utils/firebase';
import { getAuthErrorMessage } from 'utils/auth';
import { startSession, getSession } from 'utils/session';

function Login() {
  const [isLoading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isErrorOpen, setErrorOpen] = useState(false);
  
  // Form data
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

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
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error(error);
      return showErrors([getAuthErrorMessage(error)]);
    }

    try {
      // Use the email stored in the user's profile, as it's the one that owns their boards
      const res = await apiClient.getUser();
      if (res.ok) return startSession(res.data.userCredentials.email);
      await signOut(auth);
      showErrors(res.data.errors);
    } catch (error) {
      console.error(error);
      await signOut(auth);
      showErrors(['Failed to log in, please try again']);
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
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Log In
          </Typography>

          {/* Form */}
          <form className={classes.form} noValidate>
            {/* Email */}
            <TextField variant="outlined" margin="normal" fullWidth required autoFocus
              type="email" name="email" autoComplete="email" label="Email Address" 
              onChange={(e) => setEmail(e.target.value)}
              error={email !== '' && !isEmail(email)}
            />

            {/* Password */}
            <TextField variant="outlined" margin="normal" fullWidth required
              type="password" name="password" autoComplete="password" label="Password"
              onChange={(e) => setPassword(e.target.value)}
              error={password !== '' && isEmpty(password)}
            />

            <Button variant="contained" type="submit" color="primary" fullWidth
              className={classes.submit}
              onClick={handleSubmit}
              disabled={isLoading || !email || !password}
            >
              Log In
              {isLoading && <CircularProgress size={30} className={classes.progess} />}
            </Button>

            {/* Tail */}
            <Grid container>
              <Grid item>
                <LinkStyle component={Link} to="/signup" variant="body2">
                  {"Don't have an account? Sign Up"}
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

export default Login;
