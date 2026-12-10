import React from 'react'
import Navbar from './components/Navbar'
import Header from './components/Header'
import AddTodo from './components/addTodo'
import TodoItems from './components/todoItems'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'

const App = () => {
  const [todoItems , setToDoItems]=useState([{
        name: "Task 1",
        date: "2024-06-01",
      },{
        name: "Task 2",
        date: "2024-06-02",
      }])

      const buttonClicked= function(event){
        event.preventDefault()
        const newName=event.target[0].value
        const newDate=event.target[1].value
        setToDoItems([...todoItems,{name:newName,date:newDate}])
        event.target[0].value=""
        event.target[1].value=""

        console.log('button Clicked')
      }

      let deleteTodoItem=function(toDoItemName){
        const newList=todoItems.filter((item)=>item.name !== toDoItemName)
        setToDoItems(newList);
      }
       
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8 text-center">
            <Header />
            <AddTodo onButtonClick={buttonClicked}/>
            <TodoItems todoItems={todoItems} deleteButtonClicked={deleteTodoItem} />
          </div>
        </div>
      </main>
    </>
  )
}

export default App