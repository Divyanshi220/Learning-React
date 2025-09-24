import { useState } from 'react';
import './App.css';
import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import Welcomemsg from "./components/Welcomemsg";
import { TodoItemsContext } from './store/todo-items-store';

function App() {
const [todoItems,setToDoItems]=useState([]);

const addNewItem=(itemName,itemDueDate)=>{
  const newTodoItems = [...todoItems,{name:itemName,dueDate:itemDueDate}]
  setToDoItems(newTodoItems);
}
const deleteItem=(todoItemName)=>{
  const newTodoItem=todoItems.filter((item)=>item.name!==todoItemName)
  setToDoItems(newTodoItem);
}
  return (
    <TodoItemsContext.Provider
    value={{
      //if both key value are same then
      todoItems,
      addNewItem,
      deleteItem
      // todoItems:todoItems,
      // addNewItem:addNewItem,
      // deleteItem:deleteItem
      }}
    >
    <div className="todo-container">
      <AppName />
      <div className="item-container">
        <AddToDo handleNewItems={addNewItem}/>
        <Welcomemsg></Welcomemsg>
        <TodoItems
        onDeleteClick={deleteItem}></TodoItems>
      </div>
    </div>
    </TodoItemsContext.Provider>
  );
}
export default App;
