import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import InputLabel from '@material-ui/core/InputLabel';
import CurrencyInput from 'react-currency-input-field';

export default function InputQuantity (props){
    
    return (
        <div className={props.inputContainerClassName}>
                <FormControl className={props.controlClasses}>
                    <InputLabel
                        className="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiFormLabel-filled"
                        htmlFor={props.labelText}>{props.labelText + (props.required == true ? '*' : '')}</InputLabel>
                    <div className={`MuiInputBase-root MuiInput-root MuiInput-underline w-full MuiInputBase-formControl MuiInput-formControl MuiInputBase-adornedStart ${props.error ? 'Mui-error Mui-error': ''}`}>
                        <div className="MuiInputAdornment-root MuiInputAdornment-positionStart"></div>
                        <CurrencyInput
                        intlConfig={{ locale: 'es-CO'}}
                            className={props.inputClassName}
                          maxLength={props.maxLength}
                            name={props.name}
                            id={props.name}
                            placeholder={props.placeholder}
                            value={props.value}
                            decimalSeparator="," 
                            groupSeparator="."
                            onBlur={props.onBlur}
                            onValueChange={(value) => props.onChange(value)}
                        />
                        <p className="MuiFormHelperText-root MuiFormHelperText-filled Mui-focused"></p>
                    </div>
                    <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
                </FormControl>
        </div>
    )
}