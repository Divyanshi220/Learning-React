import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

//  conditional rendering
//  if-else / ternary / logical


function App() {
  let Fooditems=['Dal','Green veg','Roti','Salad','Milk','Ghee'];
  //1.
  // if(Fooditems.length==0){
  //   return <h3> I am still hungry.</h3>;
  // }
  // 3.
  // let emptyMessage=Fooditems.length===0? <h3> I am still hungry</h3>:null;
  return (
   <>
   <h1> Healthy Food</h1>


   {/* 2. */}
   {/* {Fooditems.length===0? <h3> I am still hungry</h3>:null} */}


   {/* {emptyMessage} */}

   {/* 4. */}

   {Fooditems.length===0 && <h3> I am still hungry. </h3>}
   <ul className="list-group">
   {Fooditems.map((item)=>(
    <li key={item} className="list-group-item">
      {item}
    </li>
   ))}
   </ul>
   </>
  );
}

export default App;
