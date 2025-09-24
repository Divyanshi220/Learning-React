import styles from "./ButtonsContainer.module.css";
const ButtonContainer=({onButtonClicked})=>{
    let buttonNames=['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.']
    return(
          <div className={styles.buttonContainer}>
          {buttonNames.map(buttonName=>
          <button className={styles.button}
          // app me ntk na ho ki kon sa button h niklna pad ra target me children me jake dhundh ke isse accha whi se pass krlo jaha se ara
          onClick={()=>onButtonClicked(buttonName)}
          >{buttonName}
          </button>)}
        </div>
    )
};
export default ButtonContainer