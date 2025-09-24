function TodoItem2(){
    let todoName='Go to college';
    let todoDate='4/10/2023';
    return (
        <div className="row row-kg">
          <div className="col-6">
            {todoName}
          </div>
          <div className="col-4">
            {todoDate}
          </div>
          <div className="col-2">
            <button type="button" className="btn btn-danger kg-button">Delete</button>
          </div>
        </div>
    )
}
export default TodoItem2;