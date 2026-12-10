import React from 'react'
import Todoitem from './todoitem'
const TodoItems = ({todoItems,deleteButtonClicked}) => {
    console.log(todoItems)

  return (
    <div className="list-group mt-4">
        {todoItems.map((todo) => (
            <Todoitem todoName={todo.name} todoDate={todo.date} deleteButtonClicked={deleteButtonClicked} key={todo.name} />
        ))}
    </div>
  )
}

export default TodoItems