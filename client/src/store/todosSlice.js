import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  todos: [],
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload);
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo, index) => index !== action.payload);
    },
    editTodo: (state, action) => {
      const { todoIndex, newTitle } = action.payload;
      const todo = state.todos[todoIndex];
      if (todo) {
        todo.title = newTitle;
      }
    },
    checkTodo: (state, action) => {
      const todo = state.todos[action.payload];
      if (todo) {
        todo.isDone = !todo.isDone;
      }
    },
  },
});

export const { addTodo, deleteTodo, editTodo, checkTodo } = todosSlice.actions;
export default todosSlice.reducer;