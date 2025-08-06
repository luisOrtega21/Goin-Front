import React, { useState } from 'react';
import SearchRoundedIcon from '@material-ui/icons/SearchRounded';
import InputText from './InputText';

export default function SearchBar(props) {
    
    if(props.iconLeft ){
        return (
            <div style={{padding:"10px", margin:"10px"}}>
                <SearchRoundedIcon className="text-gray-400"></SearchRoundedIcon>
                <InputText 
                    minLength={1} 
                    maxLength={100} 
                    name="searchBar"
                    value={props.term}
                    placeholder="Busqueda Rapida"
                    inputClassName="cursor-text	w-full py-1.5 px-0 outline-none border-b-2 text-base bg-transparent transition duration-200 focus:border-red-700"
                    inputContainerClassName="contents"
                    labelText=""
                    labelClassName="block text-1 transition duration-500 ease-in-out" 
                    onChange={props.handleUserInput}
                    onBlur={props.handleOnBlurInput}></InputText>
            </div>
        )
    }
    else 
    {
        return (
            <div style={{padding:"10px", margin:"10px"}}>
                <InputText 
                    minLength={1} 
                    maxLength={100} 
                    name="searchBar"
                    value={props.term}
                    placeholder="Busqueda Rapida - (Nombre)"
                    inputClassName="cursor-text	w-full py-1.5 px-0 outline-none border-b-2 text-base bg-transparent transition duration-200 focus:border-red-700"
                    inputContainerClassName="contents"
                    labelText=""
                    labelClassName="block text-1 transition duration-500 ease-in-out" 
                    onChange={props.handleUserInput}
                    onBlur={props.handleOnBlurInput}></InputText>
                <SearchRoundedIcon className="text-gray-400"></SearchRoundedIcon>
            </div>
        )
    }
}