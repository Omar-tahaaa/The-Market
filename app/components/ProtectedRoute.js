"use client";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children }) {
  const userName = useSelector((state) => state.userName.userName);
  const router = useRouter();

  useEffect(() => {
    if (!userName) {
      router.replace("/login");
    }
  }, [userName, router]);

  if (!userName) return null;
  return children;
}
