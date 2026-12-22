import React from 'react';

import { useStyles } from './input-box-styles';
import {
  Paper, InputBase, IconButton
} from '@material-ui/core';
import {
  Add as AddIcon
} from '@material-ui/icons';

interface InputBoxProps {
  insertLink: (linkUrl: string) => void;
}

function InputBox(props: InputBoxProps) {
  // Pass the link to parent container
  // Paper renders as a <form>, but its types only know about its default <div>
  const handleSubmit = (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const input = form.elements.namedItem('url') as HTMLInputElement;
    if (input.value !== '') {
      props.insertLink(input.value);
      input.value = '';
    }
  }
  
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <div className={classes.footer}>
        <Paper elevation={6} component="form" className={classes.form} onSubmit={handleSubmit}>
          <InputBase
            name="url"
            className={classes.input}
            placeholder="Add a link"
          />
          <IconButton type="submit" color="primary" className={classes.iconButton}>
            <AddIcon />
          </IconButton>
        </Paper>
      </div>
    </div>
  );
}

export default InputBox;
