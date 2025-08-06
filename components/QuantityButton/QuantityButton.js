import React, { useState } from "react";



const QuantityButton = (props) => {
  const counter = props.counter;
  const limit = props.quantity;
  const min=props.min?props.min:1

  function isNumberKey(evt){
  
    let charCode = (evt.which) ? evt.which : evt.keyCode;
    if (charCode == 46 || charCode > 31 && (charCode < 48 || charCode > 57)){
        evt.preventDefault();
       
        return false;
    }
    return true;
  }

  return (
    <label
      htmlFor="number"
      className="border  flex flex-row h-7	justify-around	items-center	rounded appearance-none w-6/12"
    >
      <div
        className={props?.counter > min ? "cursor-pointer" : "pointer-events-none"}
        onClick={props.handleChangeInput}
       
      >
        <img src={props.leftImg.src} className="w-2.5"  id='minour' name={counter}></img>
      </div>
      <input
       onKeyPress={isNumberKey}
        type="number"
        className="text-center border-none	outline-none appearance-none m-0 w-3/5"
        onFocus={props.handleChangeInput}
        onChange={props.handleChangeInput}
        onBlur={props.handleChangeInput}
        value={counter>limit?limit?.toString():counter?.toString()}
      ></input>

      <button
        className={
          props.counter === limit ? "pointer-events-none" : "cursor-pointer"
        }
        
        onClick={props.handleChangeInput}
      >
        <img src={props.rightImg.src} className="w-2.5" id='plus' name={counter}></img>
      </button>
    </label>
  );
};
export default QuantityButton;

