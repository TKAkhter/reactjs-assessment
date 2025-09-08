import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("projects") || "[]"),
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    addProject: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem("projects", JSON.stringify(state.items));
    },
    updateProject: (state, action) => {
      action.payload;
      const idx = state.items.findIndex((p) => String(p.id) === String(action.payload.id));

      if (idx !== -1) {
        state.items[idx] = action.payload;
      } else {
        state.items.push(action.payload);
      }

      localStorage.setItem("projects", JSON.stringify(state.items));
    },
  },
});

export const { addProject, updateProject } = projectsSlice.actions;
export const projectsReducer = projectsSlice.reducer;
