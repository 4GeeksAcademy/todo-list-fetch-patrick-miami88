import React, { useEffect, useState } from "react";
import { Todo } from "./Todo";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleInputChange = (event) => {
    if (event.key === "Enter") {
      console.log("Event was the enter key!");
      addTodo();
    }
  };

  const addTodo = async() => {
    if (inputValue.length > 0) {
      const response = await fetch("https://playground.4geeks.com/todo/todos/Patrick", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "label": inputValue, 
          "is_done": false
        })
      }) 
      const data = await response.json()
      getTodos()
      setInputValue("");
    }
  };

  const getTodos = async() => {
    const response = await fetch("https://playground.4geeks.com/todo/users/Patrick");
    if (!response.ok ){
      console.log("Something went wrong")
      return
    }
    const data = await response.json()
    console.log(data)
    setTodos(data.todos)
    return data
  };

  const createUser = async() => {
    const response = await fetch("https://playground.4geeks.com/todo/users/Patrick", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      // body: JSON.stringify({

      // })
    })
    if (!response.ok ){
      getTodos()
      return
    }
    const data = await response.json()
    return data 
  }

  useEffect(()=> {
    createUser()
  }, [])

  return (
    <div className="text-center w-50 border border-secondary mx-auto mt-5">
      <h2 className="text-center mt-5">Add a todo!</h2>
      <div className="d-flex mx-auto my-3">
        <input
          type="text"
          className="form-control w-25 me-2 ms-auto"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleInputChange}
        />
        <button className="btn btn-success me-auto" onClick={addTodo}>
          Add item
        </button>
      </div>
      {todos.length != 0 ? (
        todos.map((todo, index) => (
          <Todo
            todoValue={todo.label}
            setTodos={setTodos}
            todos={todos}
            index={index}
            key={todo.id}
            id={todo.id}
            getTodos={getTodos}
          />
        ))
      ) : (
        <h5>Currently no todos, go and add one you simpleton!</h5>
      )}
      <div className="py-3 border-top border-secondary">
        <h4 className="ms-5">
          {todos.length === 1
            ? `${todos.length} items left!`
            : `${todos.length} items left!`}
        </h4>
      </div>
    </div>
  );
};

export default Home;