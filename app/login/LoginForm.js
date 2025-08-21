"use client";

import { Stack, Button, FormHelperText } from "@mui/material";
import { signInSchema } from "../validations/validation";
import FormInput from "../components/FormInput";
import { useState } from "react";
import { useRouter } from "next/navigation";
import FormStructure from "../components/FormStructure";
import useFormHook from "../customHooks/useFormHook";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { setUserName } from "../slices/userName";

const LoginForm = ({ formInputs }) => {
  const { users, register, handleSubmit, errors, dispatch, router } =
    useFormHook(signInSchema);
  const [invalidCredentials, setInvalidCredentials] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitHandler = (data) => {
    setIsSubmitting(true);
    const found = users.find(
      (user) => user.email === data.email && user.password === data.password
    );
    if (found) {
      setInvalidCredentials(false);
      const userName = data.email.substring(0, data.email.indexOf("@"));
      dispatch(setUserName(userName));
      toast.success("Login successful! Redirecting...", {
        autoClose: 1500,
        onClose: () => router.push("/products"),
      });
    } else {
      setInvalidCredentials(true);
      toast.error("Invalid credentials", { autoClose: 2000 });
      setIsSubmitting(false);
    }
  };

  return (
    <FormStructure type="Login">
      <form onSubmit={handleSubmit(submitHandler)}>
        <Stack spacing={2}>
          {formInputs.map((input) => (
            <FormInput
              key={input.name}
              name={input.name}
              register={register}
              errors={errors}
              label={input.label}
              type={input.type}
            />
          ))}
          <Button
            variant="contained"
            color="success"
            type="submit"
            size="large"
            sx={{ mt: 1 }}
            fullWidth
            disabled={isSubmitting}
          >
            Login
          </Button>
          {invalidCredentials && (
            <FormHelperText id="my-helper-text">
              Invalid credentials
            </FormHelperText>
          )}
        </Stack>
      </form>
    </FormStructure>
  );
};

export default LoginForm;
