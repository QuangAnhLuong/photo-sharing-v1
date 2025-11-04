import React from "react";
import { Typography, Box, Divider, Button, Stack } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

export default function UserDetail () {
  const { userId } = useParams();
  const user = models.userModel(userId);

  if (!user) {
    return <Typography variant="body1" sx={{ p: 2 }}>User not found.</Typography>;
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Stack spacing={1}>
        <Typography><strong>Location:</strong> {user.location}</Typography>
        <Typography><strong>Occupation:</strong> {user.occupation}</Typography>
        <Typography><strong>Description:</strong> {user.description}</Typography>
      </Stack>
      <Box sx={{ mt: 3 }}>
        <Button variant="contained" component={Link} to={`/photos/${user._id}`}>
          Photos of {user.first_name}
        </Button>
      </Box>
    </Box>
  );
}
