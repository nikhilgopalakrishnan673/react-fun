import React from 'react'
import Todolist from './todolist'
const TodoItems = ({todoItems}) => {
    console.log(todoItems)

  return (
    <div>
        {todoItems.map((todo) => (
            <Todolist todoName={todo.name} todoDate={todo.date} />
        ))}
    </div>
  )
}

export default TodoItems