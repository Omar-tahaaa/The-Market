import fetchFormType from "../utils/fetchFormType";
import RegistrationForm from "./RegisterForm";

export const metadata = {
  title: "register",
};

export default async function FormContainer() {
  const formInputs = await fetchFormType("registerForm");

  return <RegistrationForm formInputs={formInputs} />;
}
