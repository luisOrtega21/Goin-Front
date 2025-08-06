import 'date-fns';
import React from 'react';
import Grid from '@material-ui/core/Grid';
import DateFnsUtils from '@date-io/date-fns';
import es from 'date-fns/locale/es';
import FormHelperText from '@material-ui/core/FormHelperText';
import { MuiPickersUtilsProvider, KeyboardTimePicker, KeyboardDatePicker,KeyboardDateTimePicker } from '@material-ui/pickers';
import { useRouter } from 'next/router';

const InputDateTime = (props) => { 
    const router = useRouter();

    const errorClasses = `${(props.error) ? "border-2": "border:3"}`
    return(
        <div className={props.inputContainerClassName}>

      
        <div className={props.labelClassName}>
        <MuiPickersUtilsProvider
            
             utils={DateFnsUtils}
             locale={es}>
            <Grid container>
                <KeyboardDateTimePicker
                minDateMessage={props.minDateMessage}
                disabled={props.disabled?props.disabled:false}
                variant={props.variant}
                inputVariant={props.inputVariant}
                disableFuture={props.disableFuture}
                disablePast={props.disablePast}
                openTo="day"
                format={(props.format !== '') ? props.format : "dd/MM/yyyy"}
                margin="normal"
                id="date-picker-inline"
                label={props.labelText}
                value={props.value}
                views={["year", "month", "date","hours","minutes"]}
                onChange={props.onChange}
                className={props.controlClasses}
                cancelLabel={'Cancelar'}
                minDate={props.minDate?props.minDate:"01/01/1900"}
                maxDate={props.maxDate?props.maxDate:new Date}
                maxDateMessage={'La fecha no debe ser posterior a la fecha máxima'}
                InputProps={{
                    style: {
                        fontSize: router.pathname==="/administration/promotions"?'x-small':'small',
                       
                    }
                }}
                />
            </Grid>
        </MuiPickersUtilsProvider>
        <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
        </div>
        </div>
    )
}

export default InputDateTime;