import 'date-fns';
import React from 'react';
import Grid from '@material-ui/core/Grid';
import DateFnsUtils from '@date-io/date-fns';
import es from 'date-fns/locale/es';
import FormHelperText from '@material-ui/core/FormHelperText';
import { MuiPickersUtilsProvider, KeyboardTimePicker, KeyboardDatePicker } from '@material-ui/pickers';

const InputDate = (props) => { 

    const errorClasses = `${(props.error) ? "border-2": "border:3"}`
    return(
        <div className={props.inputContainerClassName}>
        <MuiPickersUtilsProvider
            
             utils={DateFnsUtils}
             locale={es}>
            <Grid container>
                <KeyboardDatePicker
                disabled={props.disabled?props.disabled:false}
                variant={props.variant}
                inputVariant={props.inputVariant}
                disableFuture={props.disableFuture}
                openTo="day"
                format={(props.format !== '') ? props.format : "dd/MM/yyyy"}
                margin="normal"
                id="date-picker-inline"
                label={props.labelText}
                value={props.value}
                views={["year", "month", "date"]}
                onChange={props.onChange}
                className={props.controlClasses}
                invalidDateMessage='Formato de fecha invalido'
                cancelLabel={'Cancelar'}
                minDate={props.minDate?props.minDate:"01/01/1900"}
                minDateMessage={props.minDateMessage?props.minDateMessage:'La fecha no debe ser anterior a la fecha mínima'}
                InputProps={{
                    style: {
                        fontSize: 'small',
                       
                    }
                }}
                maxDate={props.maxDate?props.maxDate:new Date}
                maxDateMessage={props.maxDateMessage?props.maxDateMessage:'La fecha no debe ser posterior a la fecha máxima'}
                
                />
            </Grid>
        </MuiPickersUtilsProvider>
        <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
        </div>
    )
}

export default InputDate;