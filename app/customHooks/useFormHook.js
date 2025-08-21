import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { useEffect } from "react";
import { fetchUsers } from "../slices/userSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

function useFormHook(schema) {
  const { users } = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    mode: "onBlur",
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return {
    users,
    register,
    handleSubmit,
    errors,
    reset,
    dispatch,
    router,
  };
}

export default useFormHook;
