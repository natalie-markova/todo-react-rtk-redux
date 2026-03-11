import { useState } from 'react';
import './App.css';

const Todo = ({ todo, editTodoHandler, deleteTodoGandler, checkHandler, index }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [newtitle, setNewtitle] = useState(todo.title);

  return (
    <tr
      key={todo.title + index}
      className={`todo-item ${todo.isDone ? 'todo-item--done' : 'todo-item--pending'}`}
    >
      <td className="todo-cell todo-cell--check">
        <input
          type="checkbox"
          checked={todo.isDone}
          onChange={() => checkHandler(index)}
        />
      </td>
      <td className="todo-cell todo-cell--text">
        {isEdit ? (
          <input
            value={newtitle}
            type="text"
            onChange={(event) => setNewtitle(event.target.value)}
          />
        ) : (
          <p className={`todo-text ${todo.isDone ? 'todo-text--done' : ''}`}>{todo.title}</p>
        )}
      </td>
      <td className="todo-cell todo-cell--actions">
        <button
          onClick={() => {
            setIsEdit((prev) => !prev);
            if (isEdit) {
              editTodoHandler(index, newtitle);
            }
          }}
        >
          Edit
        </button>
        <button onClick={() => deleteTodoGandler(index)}>Delete</button>
      </td>
    </tr>
  );
};

export default Todo;