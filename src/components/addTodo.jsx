import React from 'react'

const AddTodo = ({onButtonClick}) => {

  return (
   
    <div>
        <form onSubmit={onButtonClick} className="row g-2">
            <div className="col-12 col-sm-6">
                <input type="text" placeholder='Add a task' className="form-control" />
            </div>
            <div className="col-7 col-sm-4">
                <input type="date" className="form-control" />
            </div>
            <div className="col-5 col-sm-2">
                <button type='submit' className="btn btn-primary w-100">Add</button>
            </div>
        </form>
    </div>
  )
}

export default AddTodo