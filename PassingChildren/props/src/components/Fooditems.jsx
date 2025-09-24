import Item from "./Item";
const Fooditems=(props)=>{
    return(
        <>
      <ul className="list-group">
      {props.items.map((item)=>(
        <Item key={item} fooditems={item}></Item>
      ))}
     </ul>
     </>
    )
};
export default Fooditems;