import React from "react";
import { List, ListItemButton, ListItemText, Divider, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

export default function UserList () {
  const users = models.userListModel() || [];
  const location = useLocation();
  return (
    <div>
      <Typography variant="h6" sx={{ p: 1 }}>Users</Typography>
      <Divider />
      <List dense>
        {users.map(u => (
          <ListItemButton
            key={u._id}
            component={Link}
            to={`/users/${u._id}`}
            selected={location.pathname === `/users/${u._id}`}
          >
            <ListItemText primary={`${u.first_name} ${u.last_name}`} />
          </ListItemButton>
        ))}
      </List>
    </div>
  );
}
