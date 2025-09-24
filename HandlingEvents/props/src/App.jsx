import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";
import Fooditems from "./components/Fooditems";
function App() {
  let food=['Dal','Green veg','Peas','Milk','Yougart'];
  return (
    <>
    <Container>
     <h1 className="food-heading"> Healthy Food </h1>
     {/* <Error></Error> */}
     <FoodInput></FoodInput>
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
