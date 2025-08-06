import React,{useState,useEffect} from 'react';

const Searcher=(props)=>{
   
    return (<div className={props.divClassName?props.divClassName:"flex flex-row justify-end	font-normal mb-6  md: mb-2 	"}>
            <label>
              Buscar
              <input
                type="search"
                className={props.inputClassName?props.inputClassName:"rounded-sm  border border-gray-200 w-36 ml-2  outline-none focus:border-blue-400	"}
                onClick={props.onClick}
                onChange={props.onChange}
                
              ></input>
            </label>
          </div>)
}
export default Searcher