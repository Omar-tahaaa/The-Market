"use client";
import { Button, FormHelperText, Stack } from "@mui/material";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FormInput from "../components/FormInput";
import FormStructure from "../components/FormStructure";
import useFormHook from "../customHooks/useFormHook";
import { setNewUsers } from "../slices/userSlice";
import { JSON_URL } from "../utils/api";
import { signUpSchema } from "../validations/validation";

const RegistrationForm = ({ formInputs }) => {
  const { users, register, handleSubmit, errors, reset, dispatch, router } =
    useFormHook(signUpSchema);

  const [emailExists, setEmailExists] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitHandler = async (data) => {
    setIsSubmitting(true);
    let isEmailExists = false;
    users.map((user) => {
      if (user.email === data.email) {
        setEmailExists(true);
        isEmailExists = true;
      }
    });
    if (isEmailExists) {
      return;
    }
    try {
      const response = await fetch(`${JSON_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      dispatch(setNewUsers(result));
      setEmailExists(false);
      reset();

      toast.success("Registered successfully! Redirecting to login...", {
        autoClose: 1500,
        onClose: () => router.push("/login"),
      });
    } catch (error) {
      toast.error("Registration failed. Please try again.", {
        autoClose: 2000,
      });
      setIsSubmitting(false);
    }
  };

  return (
    <FormStructure type="Registration">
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
            Register
          </Button>
          {emailExists && (
            <FormHelperText id="my-helper-text">
              Email is already exists
            </FormHelperText>
          )}
        </Stack>
      </form>
    </FormStructure>
  );
};

export default RegistrationForm;
