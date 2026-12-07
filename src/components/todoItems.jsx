import React from 'react'
import Todoitem from './todoitem'
const TodoItems = ({todoItems}) => {
    console.log(todoItems)

  return (
    <div>
        {todoItems.map((todo) => (
            <Todoitem todoName={todo.name} todoDate={todo.date} />
        ))}
    </div>
  )
}

export default TodoItems