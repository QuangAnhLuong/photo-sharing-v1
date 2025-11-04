import React from "react";
import { Typography, Box, Card, CardContent, CardHeader, Divider } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

// Helper: import all images from src/images at build time
function importAll(r) {
  const images = {};
  r.keys().forEach((key) => {
    const cleaned = key.replace("./", "");
    images[cleaned] = r(key);
  });
  return images;
}
const imageMap = importAll(require.context("../../images", false, /\.(png|jpe?g|gif)$/i));

function formatDate(d) {
  try {
    return new Date(d).toLocaleString();
  } catch (e) {
    return d;
  }
}

export default function UserPhotos () {
  const { userId } = useParams();
  const photos = models.photoOfUserModel(userId) || [];
  const user = models.userModel(userId);

  if (!user) {
    return <Typography variant="body1" sx={{ p: 2 }}>User not found.</Typography>;
  }

  if (photos.length === 0) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="h6">Photos of {user.first_name} {user.last_name}</Typography>
        <Typography variant="body2">No photos.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Photos of {user.first_name} {user.last_name}
      </Typography>
      {photos.map(photo => (
        <Card key={photo._id} sx={{ mb: 3 }}>
          <CardHeader
            title={formatDate(photo.date_time)}
            subheader={`Photo ID: ${photo._id}`}
          />
          <CardContent>
            <Box sx={{ mb: 2 }}>
              {/* Display image */}
              <img
                src={imageMap[photo.file_name]}
                alt={photo.file_name}
                style={{ maxWidth: "100%", borderRadius: 8 }}
              />
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="subtitle1" gutterBottom>Comments</Typography>
            {(!photo.comments || photo.comments.length === 0) && (
              <Typography variant="body2">No comments.</Typography>
            )}
            {photo.comments && photo.comments.map(c => (
              <Box key={c._id} sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <Link to={`/users/${c.user._id}`} style={{ textDecoration: "none" }}>
                    {c.user.first_name} {c.user.last_name}
                  </Link>{" "}
                  on {formatDate(c.date_time)}
                </Typography>
                <Typography variant="body1">{c.comment}</Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
