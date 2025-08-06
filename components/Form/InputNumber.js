import react from 'react'
import { useEffect, useState } from 'react'
import InputText from './InputText';
import TextField from '@material-ui/core/TextField';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import InputLabel from '@material-ui/core/InputLabel';
import InputAdornment from '@material-ui/core/InputAdornment';
import Input from '@material-ui/core/Input';
import { maxLengthNumber, minLengthNumber } from '../../config/variables';

const InputNumber = (props) => {
   function isNumberKey(evt){
  
    let charCode = (evt.which) ? evt.which : evt.keyCode;
    if (charCode == 46 || charCode > 31 && (charCode < 48 || charCode > 57)){
        evt.preventDefault();
       
        return false;
    }
    return true;
  }
    return (
        <div className={props.inputContainerClassName}>
                <FormControl className={props.controlClasses}>
                    <InputLabel htmlFor={props.labelText}>{props.labelText + (props.required == true ? '*' : '')}</InputLabel>
                    <Input
                        name={props.name}
                        id={props.name}
                        value={props.value}
                        error={props.error}
                        //onInput = {(e) =>{
                            //e.target.value = Math.max(0, parseInt(e.target.value) ).toString().slice(0,15)
                        //}}
                        onKeyPress={isNumberKey}
                        onChange={props.onChange}
                        onBlur={props.onBlur}
                        className={props.inputClassName}
                        required={props.required}
                        readOnly={props.readOnly}
                        type={props.type}
                        placeholder={props.placeholder}
                        minLength={props.minLength} 
                        maxLength={props.maxLength}  
                        inputProps={{ maxLength:props.maxLength,minLength:props.minLength,min: 5, max: 11, type:"number"}}

                        startAdornment={props.adornment?<InputAdornment position={props.position}>{props.adornment}</InputAdornment>:null}
                    />
                    {
                        props.error ? <FormHelperText>{props.helperText}</FormHelperText> : null
                    }
                </FormControl>
        </div>
    )
}

export default InputNumber;