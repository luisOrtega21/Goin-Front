import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function InputRadioButton(props) {
    
 
  return (
    <FormControl className={props.inputContainerClassName}>
      <FormLabel id="demo-controlled-radio-buttons-group">{props.labelText}</FormLabel>
      <RadioGroup
      row={props.row}
        aria-labelledby="demo-controlled-radio-buttons-group"
        name={props.name}
        value={props.value}
        onChange={props.onChange}
      >
          {props.options?.map((option)=>{
              return (<FormControlLabel value={option?.id} control={<Radio />} label={option?.name} key={option?.id} />)
          })}
       
      </RadioGroup>
    </FormControl>
  );
}