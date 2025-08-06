import { TextField } from "@material-ui/core";
import React,{useState} from 'react';

const OrderEditProduct=(props)=>
{   
    return(
    <>
      <div className="w-full mt-4 pb-6  text-center flex flex-col items-start	 ">
        <div className="w-full flex justify-center text-center">
          <h1 className="text-xl	">Personalizar {props.name}</h1>
        </div>
      </div>
      </>
      )
}
export default OrderEditProduct