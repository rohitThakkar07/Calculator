import React from 'react'

const ButtonsContainer = ({onButtonClick}) => {
   const buttons = [
    '/', '*', '-', 
    7, 8, 9, '+', 
    4, 5, 6, '.', 
    1, 2, 3, 0, 
  ];
  return (
   <div className="buttons-container">
       <button className="clear" onClick={onButtonClick}>C</button>
    {buttons.map((button,idx)=>{
        return <button key={idx}
          onClick={onButtonClick}
        >{button}</button>
    })}
      <button className="equal" onClick={onButtonClick}>=</button>
    </div>
  )
}

export default ButtonsContainer