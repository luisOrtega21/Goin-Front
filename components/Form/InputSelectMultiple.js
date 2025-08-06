import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';


export default function InputSelectMultiple (props){

    const ITEM_HEIGHT = 48;
    const ITEM_PADDING_TOP = 8;
    const MenuProps = {
       
     getContentAnchorEl:null,
     anchorOrigin:{
        vertical: "bottom",
        horizontal: "center",
      },
      transformOrigin:{
        vertical: "top",
        horizontal: "center",
      },
      
      PaperProps: {
        style: {
          maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
          width: 250,
        },
      },
    };


const handleOptionSelected=(selected)=>{

    const optionsList=selected.map((optionSelected)=>{
        const value=props?.options.find((option)=>option.id===optionSelected  ||option.name===optionSelected )
        return value?.name
    })
    return optionsList.join(',')
}

    let select;
    if(props.handleId){
        select=(<Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        multiple
        className={props.error ? "Mui-error Mui-error": null}
        value={props.value}
        renderValue={(selected) => handleOptionSelected(selected)}
        onChange={props.onChange}
        name={props.name}
        readOnly={props.readOnly}
        style={{marginTop:25}}
        MenuProps={MenuProps}
    ><MenuItem disabled value="">
    <em>{props.options.length>0?props.previewMessage:props.defaultPreviewMessage}</em>
  </MenuItem>
        {
           
            props.options?.sort((a, b) => a.order - b.order).map((option)  => (
                <MenuItem value={option.id} key={option.id} style={{ width: '100%' }} >
                 <Checkbox checked={props.value?.indexOf(option.id) > -1} />
              <ListItemText primary={option.name}  />
                </MenuItem>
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
                <MenuItem value={option.name} key={option.id} >{option.name}</MenuItem>
            ))
        }
</Select>)
    }
    return (
        <div className={props.inputContainerClassName}>
        <FormControl className={props.controlClasses}>
            <InputLabel id="demo-simple-select-label" >{props.labelText}</InputLabel>
            
           {select}
        <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
      </FormControl>
        </div>
    )
}