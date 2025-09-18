import React from 'react'
import './App.css'
import Display from './components/Display'
import ButtonsContainer from './components/ButtonsContainer'

const App = () => {
 
  let [calVal, setCalVal] = React.useState("");


  const onButtonClick = (e)=>{
    const btnValue = e.target.innerText;
    if(btnValue === 'C'){
      setCalVal("");
      return;
    }
    else if(btnValue === '='){
      try{
        setCalVal(eval(calVal).toString());
      }catch(err){
        setCalVal("Error"+err.message);
      }
      return;
    }
    setCalVal(calVal + btnValue);
  }
  return (
   <div className="calculator">
    <Display  value={calVal} setValue = {setCalVal}/>
    <ButtonsContainer onButtonClick={onButtonClick}/>
  </div>
  )
}

export default App