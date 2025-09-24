import styles from "./Item.module.css";
const Item=(props)=>{
    const handleBuyButtonClicked=(itemName)=> {
        console.log(`${itemName} being bought`);
    }
    return <>
    <li className={`${styles["kg-items"]} list-group-item`}>
          <span className={styles["kg-span"]}>{props.fooditems}</span>
          <button className={`${styles.button} btn btn-info`}
        //   onClick={()=>console.log(`${props.fooditems} Button is clicked`)}

        // or

        onClick={()=> handleBuyButtonClicked(props.fooditems)}
          >Buy</button>
        </li>
    </>
}
export default Item;