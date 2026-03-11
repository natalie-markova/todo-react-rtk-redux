import './App.css';
import Todo from './Todo';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { addTodo, deleteTodo, editTodo, checkTodo } from './store/todosSlice';

const App = () => {
  const dispatch = useAppDispatch();
  const todos = useAppSelector((state) => state.todos.todos);

  const addTodoHandler = (event) => {
    event.preventDefault();
    const form = event.target;
    const titleInput = form.title;

    if (titleInput && titleInput.value.trim()) {
      const data = {
        id: Date.now(),
        title: titleInput.value,
        isDone: false,
      };

      dispatch(addTodo(data));
      titleInput.value = '';
    }
  };

  const deleteTodoGandler = (todoIndex) => {
    dispatch(deleteTodo(todoIndex));
  };

  const editTodoHandler = (todoIndex, newTitle) => {
    dispatch(editTodo({ todoIndex, newTitle }));
  };

  const checkHandler = (todoIndex) => {
    dispatch(checkTodo(todoIndex));
  };

  return (
    <div className="content">
      <form onSubmit={addTodoHandler}>
        <input type="text" name="title" placeholder="New task" id="title" required />
        <button type="submit">Add</button>
      </form>
      <div className="todo-table-wrap">
        <table className="todo-table">
          <caption className="todo-table-caption">Task list</caption>
          <tbody>
            {todos.map((todo, i) => (
              <Todo
                key={todo.title + i}
                todo={todo}
                editTodoHandler={editTodoHandler}
                deleteTodoGandler={deleteTodoGandler}
                checkHandler={checkHandler}
                index={i}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;