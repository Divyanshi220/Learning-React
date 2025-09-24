import Fooditems from "./components/Fooditems";
import Error from "./components/Error.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  let food=['Dal','Green veg','Peas','Milk','Yougart'];
  return (
    <>
     <h1> Healthy Food </h1>
     <Error></Error>
     <Fooditems></Fooditems>
    </>
  )
}

export default App;
