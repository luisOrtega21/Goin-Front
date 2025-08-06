import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';


export default function InputSelect (props){
  
    let select;
    if(props.handleId){
        select=(<Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        className={props.error ? "Mui-error Mui-error": null}
        value={props.value}
        onChange={props.onChange}
        name={props.name}
        readOnly={props.readOnly}
    >
        {
           
            props.options?.sort((a, b) => a.order - b.order).map((option)  => (
                <MenuItem value={option.id} key={option.id}>{option.name}</MenuItem>
            ))
        }
</Select>)
    }else{
        select=( <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        className={props.error ? "border-b-2 border-red-500": null}
        value={props.value}
        onChange={props.onChange}
        name={props.name}
        readOnly={props.readOnly}
    >
        {
           
            props.options?.sort((a, b) => a.order - b.order).map((option)  => (
                <MenuItem value={option.name} key={option.id}>{option.name}</MenuItem>
            ))
        }
</Select>)
    }
    return (
        <div className={props.inputContainerClassName}>
        <FormControl className={props.controlClasses} variant="outlined">
            <InputLabel id="demo-simple-select-label">{props.labelText}</InputLabel>
            
           {select}
        {props.error?<FormHelperText>{props.error ? props.helperText : null}</FormHelperText>:null}
      </FormControl>
        </div>
    )
}