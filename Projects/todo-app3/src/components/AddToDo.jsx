import { useState } from "react";
function AddToDo({handleNewItems}){
  const [todoName,setTodoName]=useState('');
  const [dueDate,setDueDate]=useState('');
  const handleDateChange=(event)=>{
    setDueDate(event.target.value);
  }
  const handleNameChange=(event)=>{
    setTodoName(event.target.value);
  }
  const handleAddButtonClick=()=>{
    handleNewItems(todoName,dueDate);
    setDueDate("");
    setTodoName("");
  }
    return (
        <div className="row row-kg">
          <div className="col-6">
            <input 
            type="text" 
            placeholder="Enter Todo Here"
            value={todoName}
            onChange={handleNameChange}></input>
          </div>
          <div className="col-4">
            <input 
            type="date"
            value={dueDate}
            onChange={handleDateChange}></input>
          </div>
          <div className="col-2">
            <button type="button" className="btn btn-success kg-button"
            onClick={handleAddButtonClick}
            >
              Add
              </button>
          </div>
        </div>
    )
}
export default AddToDo;