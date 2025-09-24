const ErrorMessage=()=>{
    let food=['Dal','Green veg','Peas','Milk','Yougart'];
    return <>
    {food.length===0 &&<h1>I am still hungry</h1>}
    </>
}
export default ErrorMessage;