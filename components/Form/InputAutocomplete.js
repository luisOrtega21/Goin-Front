import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function InputAutoComplete(props) {

  return (
    <div className={props.inputContainerClassName}>

    
    <Autocomplete
    noOptionsText={'Sin resultados.'}
    loadingText={'Cargando...'}
      disablePortal 
      id="combo-box-demo"
      isOptionEqualToValue={props.isOptionEqualToValue}
      getOptionLabel={props.getOptionLabel}
      options={props.options}
      value={props.value}
      onChange={props.onChange}
      sx={{ width: props.inputWidth?props.inputWidth:300 }}
      onBlur={props.onBlur}
      renderInput={(params) => {
        
        return <TextField {...params} label={props.labelText} variant={props.variant}/>}}
    />
    </div>
  );
}

