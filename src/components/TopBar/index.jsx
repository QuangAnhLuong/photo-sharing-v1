import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

/**
 * TopBar: shows your name (left) and current view context (right).
 */
export default function TopBar () {
  const location = useLocation();

  const getContextText = () => {
    const path = location.pathname || "";
    // /users/:userId
    let m = path.match(/^\/users\/(\w+)/);
    if (m) {
      const user = models.userModel(m[1]);
      if (user) {
        return `${user.first_name} ${user.last_name}`;
      }
    }
    // /photos/:userId
    m = path.match(/^\/photos\/(\w+)/);
    if (m) {
      const user = models.userModel(m[1]);
      if (user) {
        return `Photos of ${user.first_name} ${user.last_name}`;
      }
    }
    // /users list
    if (path.startsWith("/users")) {
      return "Users";
    }
    return "";
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar sx={{ width: "100%" }}>
        <Typography variant="h6" color="inherit" sx={{ flexGrow: 1 }}>
          {/* Left side: your name */}
          Your Name
        </Typography>
        <Box sx={{ ml: 2 }}>
          <Typography variant="subtitle1" color="inherit" data-testid="topbar-context">
            {getContextText()}
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
