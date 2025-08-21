import { FormControl, FormHelperText, Input, InputLabel } from "@mui/material";

function FormInput({ name, register, errors, label, type }) {
  return (
    <FormControl>
      <InputLabel htmlFor={name}>{label}</InputLabel>
      <Input id={name} {...register(name)} type={type} />
      <FormHelperText id="my-helper-text">
        {errors?.[name]?.message && errors?.[name]?.message}
      </FormHelperText>
    </FormControl>
  );
}

export default FormInput;
