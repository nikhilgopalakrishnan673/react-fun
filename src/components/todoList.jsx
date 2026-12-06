import React from 'react'

const Todolist = ( todoList ) => {
    const { todoName,todoDate } = todoList;
  return (
    <div>
        {todoList.map((eachtodo)=>{
            return( <>
                <h1>{todoName}</h1>
                <h2>{todoDate}</h2>
                <button>Delete</button>
                  </>)
        })}
    </div>
  )
}

export default Todolist