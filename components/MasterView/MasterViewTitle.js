import React, { useState } from 'react';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import useUser from '../../hooks/useUser';

export default function MasterViewTitle (props) {
    
const {isAdmin,isCashier}=useUser()
    return (
        <>
        <div className="w-full flex flex-row justify-between items-center">
            <h1 className="text-sm uppercase tracking-widest  md:text-xl">{props.title}</h1> 
            {  (!isAdmin & !isCashier) || !props.handleAdd ? <div></div>:<AddCircleOutlineIcon onClick={props.handleAdd} style={{fontSize: '1.5rem'}} className='text-green-900 cursor-pointer hover:text-white hover:cursor-pointer hover:bg-green-900 md:text-lg'></AddCircleOutlineIcon>}   
        </div>
        <hr></hr>
        </>
    )
}