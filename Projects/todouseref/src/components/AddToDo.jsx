import { useRef } from "react";

function AddToDo({handleNewItems}){
  const todoNameElement=useRef();
  const dueDateElement=useRef();

  const handleAddButtonClick=()=>{
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    todoNameElement.current.value="";
    dueDateElement.current.value="";
    console.log(`${todoName} due on: ${dueDate}`)
    handleNewItems(todoName,dueDate);
  }

    return (
        <div className="row row-kg">
          <div className="col-6">
            <input
            type="text"
            ref={todoNameElement}
            placeholder="Enter Todo Here"
            ></input>
          </div>
          <div className="col-4">
            <input
            type="date"
            ref={dueDateElement}
            ></input>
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