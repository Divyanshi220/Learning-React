import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
function App() {
  let fooditems=['Dal','Green veg','Roti','Salad','Milk'];
  return (
    // <React.Fragment>
    <>
      <h1>Healthy Food</h1>
      <ul className="list-group">
        {/* giving key here optimise re-render */}
        {fooditems.map(item=><li key={item} className="list-group-item">{item}</li>)}
        {/* <li className="list-group-item"> An item</li>
        <li className="list-group-item"> An item</li>
        <li className="list-group-item"> An item</li>
        <li className="list-group-item"> An item</li> */}
      </ul>
      </>
    //</React.Fragment> 
  )
}

export default App;