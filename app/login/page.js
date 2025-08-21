import fetchFormType from "../utils/fetchFormType";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "login",
};

export default async function FormContainer() {
  const formInputs = await fetchFormType("loginForm");

  return <LoginForm formInputs={formInputs} />;
}
