import React from 'react'
import Header from './components/Header'
import AddTodo from './components/addTodo'
import TodoItems from './components/todoItems'
import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {
       const todoItems = [{
        name: "Task 1",
        date: "2024-06-01",
      },{
        name: "Task 2",
        date: "2024-06-02",
      },{
        name: "Task 3",
        date: "2024-06-03",
      }]
  return (
    <center>
      <Header />
      <AddTodo/>
      <TodoItems todoItems={todoItems} />
    </center>
  )
}

export default App