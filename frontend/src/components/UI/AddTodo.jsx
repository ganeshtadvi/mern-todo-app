import { useState } from "react";

const AddTodo = () => {
  const [addTaskClicked, setAddTaskClicked] = useState(false);
  const [list, setList] = useState([]);

  const [inputValue, setInputValue] = useState("");

  const submitTask = (e) => {
    e.preventDefault();
    setList([...list, inputValue]);
    setInputValue("");
    setAddTaskClicked(false);
  };
  const handleTaskInput = (e) => {
    setInputValue(e.target.value);
  };
  return (
    <section>
      <div className="todoList-container">
        <ul>
          {list.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>

        {addTaskClicked ? (
          <form onSubmit={submitTask}>
            <input value={inputValue} type="text" onChange={handleTaskInput} />
            <button>Submit Task</button>
          </form>
        ) : (
          <button onClick={() => setAddTaskClicked(true)}>Add Task</button>
        )}
      </div>
    </section>
  );
};

export default AddTodo;
