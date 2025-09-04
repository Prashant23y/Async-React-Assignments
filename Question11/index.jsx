import React, { useState } from 'react';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim() === '') return; 
    setTasks([...tasks, { text: input.trim(), completed: false }]);
    setInput('');
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((task, i) => i !== index); 
    setTasks(newTasks);
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add new task"
      />
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map((task, i) => (
          <li key={i}>
            <span
              onClick={() => toggleComplete(i)}
              style={{
                textDecoration: task.completed ? 'line-through' : 'none',
                cursor: 'pointer'
              }}
            >
              {task.text}
            </span>
            <button onClick={() => deleteTask(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;

/*
    --------------------------------------Note: Issues & fixes----------------------------------

    1. Issue: addTask function was not checking either input field is empty or not
       fix: Added a condition if(input.trim() === '') return; before pushing the task to the list

    2. Issue: When we were clicking a task toggled its completed value but didn't show a visible change.
       fix: Added inline style textDecoration: task.completed ? 'line-through' : 'none'.

    3. Issue: The delete function used i !== index - 1, due to which if our index 2 task is clicked to delete but index 1 task was deleting.
       Fix: Corrected the code to i !== index so it deletes the correct task.

       
*/ 