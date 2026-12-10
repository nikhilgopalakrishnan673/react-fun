import React from 'react'
import { TiDelete } from "react-icons/ti";


const todoitem = (
  {todoName, todoDate , deleteButtonClicked}
) => {
  return (
    <div className="list-group-item">
      <div className="row g-2 align-items-center">
        <div className="col-12 col-sm-6 text-sm-start text-break fs-5">{todoName}</div>
        <div className="col-7 col-sm-3 text-body-secondary">{todoDate}</div>
        <div className="col-5 col-sm-3">
          <button
            onClick={() => deleteButtonClicked(todoName)}
            className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-1"
          >
            <TiDelete />Delete
          </button>
        </div>
      </div>
    </div>
  )
} 

export default todoitem