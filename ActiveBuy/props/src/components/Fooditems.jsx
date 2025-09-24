import Item from "./Item";
const Fooditems=(props)=>{
    // let food=['Dal','Green veg','Peas','Milk','Yougart'];
    return(
      <>
      <ul className="list-group">
      {props.items.map((item)=>(
        <Item 
        key={item} 
        fooditems={item}
        handleBuyButtonClicked={()=> console.log("clicked")}
        ></Item>
      ))}
  
     </ul>
     </>
    )
};
export default Fooditems;