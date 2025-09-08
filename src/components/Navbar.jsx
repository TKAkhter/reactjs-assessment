import React from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { logout } from "../redux/slices/auth";
import { useSelector, useDispatch } from "react-redux";

export const Navbar = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Button component={Link} to="/" color="inherit">
          Dashboard
        </Button>
        <Button component={Link} to="/analytics" color="inherit">
          Analytics
        </Button>
        <div style={{ flex: 1 }} />
        {user ? (
          <>
            <Typography variant="body1">{user.username}</Typography>
            <Button color="inherit" onClick={() => dispatch(logout())}>
              Logout
            </Button>
          </>
        ) : (
          <Button component={Link} to="/login" color="inherit">
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};
