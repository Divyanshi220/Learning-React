function TodoItem({todoName,todoDate,onDeleteClick}){
    return (
        <div className="row row-kg">
          <div className="col-6">
            {todoName}
          </div>
          <div className="col-4">
            {todoDate}
          </div>
          <div className="col-2">
            <button
            
            type="button"
            className="btn btn-danger kg-button"
            onClick={()=>onDeleteClick(todoName)}>
              Delete</button>
          </div>
        </div>
    )
}
export default TodoItem;