import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todo: [],
};

// const addToDo = (state, action) => {
//   state.todo.push({
//     id: nanoid(),
//     text: action.payload,
//   });
// };

// const removeToDo = (state, action) => {
//   state.todo = state.todo.filter((val) => val.id !== action.payload);
// };

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addToDo: (state, action) => {
        state.todo.push({
          id: nanoid(),
          text: action.payload,
        });
      },
    removeToDo:(state, action) => {
        state.todo = state.todo.filter((val) => val.id !== action.payload);
      },
  },
});

export default todoSlice.reducer;
export const { addToDo, removeToDo } = todoSlice.actions
