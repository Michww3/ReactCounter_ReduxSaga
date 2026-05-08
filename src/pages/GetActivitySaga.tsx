import React from "react";
import {
  Box,
  Button,
  Typography,
  CircularProgress
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";

import { fetchTasks } from "../store/activitySaga/slice";

export default function GetActivitySaga() {
  const dispatch = useDispatch();

  const { loading, posts, error } = useSelector(
    (state: RootState) => state.activity
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">
        Redux Saga - Получить новую активность
      </Typography>

      <Button
        variant="contained"
        onClick={() => dispatch(fetchTasks())}
        sx={{ mt: 2 }}
      >
        Получить активность
      </Button>

      {loading && (
        <Box sx={{ mt: 2 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      <Box sx={{ mt: 3 }}>
        {posts.slice(0, 10).map((post) => (
          <Box
            key={post.id}
            sx={{
              border: "1px solid #ccc",
              p: 2,
              mb: 2,
              borderRadius: 2
            }}
          >
            <Typography variant="subtitle2" color="textSecondary">
              ID: {post.id}
            </Typography>

            <Typography variant="subtitle2" color="textSecondary">
              User ID: {post.userId}
            </Typography>

            <Typography variant="h6">
              {post.title}
            </Typography>

            <Typography>
              {post.body}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}