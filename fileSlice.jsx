import { createSlice } from "@reduxjs/toolkit";

const fileSlice = createSlice({
  name: "files",
  initialState: {
    files: []
  },
  reducers: {
    addFile: (state, action) => {
      state.files.push(action.payload);
    },

    deleteFile: (state, action) => {
      state.files = state.files.filter(
        (file) => file.name !== action.payload
      );
    }
  }
});

export const { addFile, deleteFile } = fileSlice.actions;

export default fileSlice.reducer;