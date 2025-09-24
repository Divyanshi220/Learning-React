// import Item from "./Item";
// import {useState} from "react";
// const Fooditems=(props)=>{
//   let [activeItems,setActiveItems]=useState([]);
//   let onBuyButton=(item,event)=>{
//     let newItems=[...activeItems,item];
//     setActiveItems(newItems);
//   };
//       return(
//       <>
//       <ul className="list-group">
//       {props.items.map((item)=>(
//         <Item 
//         key={item} 
//         fooditems={item}
//         bought={activeItems.includes(item)}
//         handleBuyButtonClicked={(event)=> onBuyButton(item,event)}
//         ></Item>
//       ))}
//      </ul>
//      </>
//     )
// };
// export default Fooditems;


import { useState } from "react";
import Item from "./Item";

const Fooditems = (props) => {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <ul className="list-group">
      {props.items.map((item) => (
        <Item
          key={item}
          fooditems={item}
          bought={activeItem === item}
          handleBuyButtonClicked={() => setActiveItem(item)}
        />
      ))}
    </ul>
  );
};

export default Fooditems;
