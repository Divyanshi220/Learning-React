import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from "react";
import './App.css';
import Container from "./components/Container";
import Error from "./components/Error.jsx";
import FoodInput from "./components/FoodInput";
import Fooditems from "./components/Fooditems";
function App() {
  // let food=['Dal','Green veg','Peas','Milk','Yougart'];
  // let textStateArr=useState("Food Item Entered by user");
  // let textToShow=textStateArr[0];
  // let setTextState=textStateArr[1];

  //or

  let [textToShow,setTextState]=useState();

  let [food,setFoodItems]=useState([
  ]);



  // console.log(`Current value of textState:${textToShow}`);
  const handleOnChange=(event)=>{
      console.log(event.target.value);
      setTextState(event.target.value);
  }
  const onKeyDown=(event)=>{
    if(event.key==='Enter'){
      let newFoodItem=event.target.value;
      let newItems=[...food,newFoodItem]
      event.target.value="";
      console.log("food value entered is"+newFoodItem);
      setFoodItems(newItems);
    }
      // console.log(event.target.value);
      // setTextState(event.target.value);
  }
  return (
    <>
    <Container>
     <h1 className="food-heading"> Healthy Food </h1>
     <p>{textToShow}</p>
     <Error items={food}
     ></Error>
     {/* <FoodInput handleOnChange={handleOnChange}></FoodInput> */}
     <FoodInput handleKeyDown={onKeyDown}></FoodInput>
     <Fooditems items={food}></Fooditems>
    </Container> 
    <Container>
      <p>
        Above is the loist of healthy foods that are good for ypu and yo ur well being.
      </p>
    </Container>
    </>
  )
}
export default App;
