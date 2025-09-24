import './App.css';
import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
function App() { 
  const todoItems=[{
    name:'Buy Milk',
    date:'8/17/2025'
  },
  {
    name:'Go to College',
    date:'8/17/2025'
  }
];
  return (
    <div className="todo-container">
      <AppName />
      <div className="item-container">
        <AddToDo />
        <TodoItems todoItems={todoItems}></TodoItems>

      </div>
      
    </div>
  );
}
export default App;
