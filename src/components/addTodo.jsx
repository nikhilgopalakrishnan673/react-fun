import React from 'react'

const AddTodo = () => {

  return (
   
    <div>
        <form>  
            <input type="text" placeholder='Add a task' />
            <input type="date" />
            <button type='submit'>Add</button>
        </form>
    </div>
  )
}

export default AddTodo