"use client";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Button,
  Container,
  IconButton,
  Dialog,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import LocalGroceryStoreIcon from "@mui/icons-material/LocalGroceryStore";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { clearUserName } from "../slices/userName";

import LogoutDialog from "./LogoutDialog";
import NavLinks from "./NavLinks";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const { userName } = useSelector((state) => state.userName);

  const handleLogout = () => {
    setOpen(false);
    dispatch(clearUserName());

    toast.success("Logged out successfully!", {
      autoClose: 1200,
      onClose: () => router.push("/login"),
    });
  };

  return (
    <Box sx={{ flexGrow: 1, zIndex: 100, position: "relative" }}>
      <ToastContainer position="top-center" />
      <AppBar position="static" color="white">
        <Container>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
            >
              <Link
                href="/"
                style={{ textDecoration: "none", color: "black", marginTop: 4 }}
              >
                <LocalGroceryStoreIcon />
              </Link>
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              {userName ? `Welcome, ${userName}` : "MARKET"}
            </Typography>

            <NavLinks userName={userName} onLogoutClick={() => setOpen(true)} />
          </Toolbar>
        </Container>
      </AppBar>
      <LogoutDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleLogout}
      />
    </Box>
  );
}
