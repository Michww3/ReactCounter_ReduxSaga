import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ActivityState, Post } from "./types";

const initialState: ActivityState = {
  loading: false,
  posts: [],
  error: null
};

const activitySlice = createSlice({
  name: "activity",
  initialState,

  reducers: {
    fetchTasks(state) {
      state.loading = true;
      state.error = null;
    },

    fetchTasksSuccess(state, action: PayloadAction<Post[]>) {
      state.loading = false;
      state.posts = action.payload;
    },

    fetchTasksFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    }
  }
});

export const {
  fetchTasks,
  fetchTasksSuccess,
  fetchTasksFailure
} = activitySlice.actions;

export default activitySlice.reducer;