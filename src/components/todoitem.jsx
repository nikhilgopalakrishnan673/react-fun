import React from 'react'

const todoitem = (
  {todoName, todoDate}
) => {
  return (
    <div>
      <h1>{todoName}</h1>
      <h1>{todoDate}</h1>
      <button>Delete</button>
    </div>
  )
}

export default todoitem