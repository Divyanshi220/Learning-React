import { useState } from "react";
import './App.css';
import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import Welcomemsg from "./components/Welcomemsg";
function App() {
//   const initialTodoItems=[{
//     name:'Buy Milk',
//     date:'8/17/2025'
//   },
//   {
//     name:'Go to College',
//     date:'8/17/2025'
//   }
// ];

const [todoItems,setToDoItems]=useState([]);

//functional update avoid state values during asynchronous updates
const handleNewItems=(itemName,itemDueDate)=>{
  // setToDoItems((currValue)=>{
  //     const newTodoItems = [...currValue,{name:itemName,dueDate:itemDueDate}];
  //     return newTodoItems;
  // });
  setToDoItems((currValue)=>{
      [...currValue,{name:itemName,dueDate:itemDueDate}];

  });
}
// const handleNewItems=(itemName,itemDueDate)=>{
//   console.log(`New Item Added : ${itemName} Date:${itemDueDate}`)
//   const newTodoItems = [...todoItems,{name:itemName,dueDate:itemDueDate}]
//   setToDoItems(newTodoItems);
// }

const handleDeleteItem=(todoItemName)=>{
  console.log(`item deleted:${todoItemName}`);
  const newTodoItem=todoItems.filter(item=>item.name!==todoItemName)
  setToDoItems(newTodoItem);
}

  return (
    <div className="todo-container">
      <AppName />
      <div className="item-container">
        <AddToDo handleNewItems={handleNewItems}/>
        {todoItems.length===0 &&<Welcomemsg></Welcomemsg>}
        <TodoItems
        todoItems={todoItems}
        onDeleteClick={handleDeleteItem}></TodoItems>
      </div>
      
    </div>
  );
}

export default App;
