import type React from 'react';
import { TextField } from '@material-ui/core';
import type { OutlinedTextFieldProps } from '@material-ui/core';

type FormTextFieldProps = Omit<OutlinedTextFieldProps, 'onSubmit'> & {
  component: 'form';
  onSubmit: React.FormEventHandler<HTMLFormElement>;
};

// TextField forwards `component` to its root FormControl, which lets it render as a
// <form>, but its types don't declare that prop
const FormTextField = TextField as unknown as React.ComponentType<FormTextFieldProps>;

export default FormTextField;
