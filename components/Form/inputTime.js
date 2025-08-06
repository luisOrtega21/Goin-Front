import 'date-fns';
import React from 'react';
import Grid from '@material-ui/core/Grid';
import DateFnsUtils from '@date-io/date-fns';
import es from 'date-fns/locale/es';
import FormHelperText from '@material-ui/core/FormHelperText';
import { MuiPickersUtilsProvider, KeyboardTimePicker, KeyboardDatePicker,TimePicker } from '@material-ui/pickers';

const InputTime = (props) => { 

    const errorClasses = `${(props.error) ? "border-2": "border:3"}`
    return(
        <div className={props.inputContainerClassName}>
        <MuiPickersUtilsProvider
            
             utils={DateFnsUtils}
             locale={es}>
            <Grid container>
            <TimePicker  disabled={props.disabled?props.disabled:false}
                variant={props.variant}
                inputVariant={props.inputVariant}
                disableFuture={props.disableFuture}
                openTo="day"
                format={(props.format !== '') ? props.format : "dd/MM/yyyy"}
                margin="normal"
                id="date-picker-inline"
                label={props.labelText}
                value={props.value}
                views={["hours","minutes","seconds"]}
                onChange={props.onChange}
                className={props.controlClasses}
                cancelLabel={'Cancelar'}
                minDate="01/01/1900"
                maxDate={props.maxDate?props.maxDate:new Date} />
               
            </Grid>
        </MuiPickersUtilsProvider>
        <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
        </div>
    )
}

export default InputTime;