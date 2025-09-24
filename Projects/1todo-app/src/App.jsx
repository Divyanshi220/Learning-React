import './App.css';
import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import TodoItem1 from "./components/TodoItem1";
import TodoItem2 from "./components/TodoItem2";
function App() { 
  return (
    <div className="todo-container">
      <AppName />
      <div className="item-container">
        <AddToDo />
      <TodoItem1 />
      <TodoItem2 />
      </div>
      
    </div>
  );
}
export default App;
