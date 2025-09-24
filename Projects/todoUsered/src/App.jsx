import './App.css';
import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import Welcomemsg from "./components/Welcomemsg";
import { TodoItemsContextProvider } from './store/todo-items-store';


function App() {
  return (
  <TodoItemsContextProvider>
    <div className="todo-container">
      <AppName />
      <div className="item-container">
        <AddToDo/>
        <Welcomemsg></Welcomemsg>
        <TodoItems></TodoItems>
      </div>
    </div>
    </TodoItemsContextProvider>
  );
}
export default App;
