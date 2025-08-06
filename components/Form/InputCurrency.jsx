import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import InputLabel from '@material-ui/core/InputLabel';
import CurrencyInput from 'react-currency-input-field';

export default function InputCurrency (props){
 
    return (
        <div className={props.inputContainerClassName}>
                <FormControl className={props.controlClasses}>
                    <InputLabel
                        className="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiFormLabel-filled"
                        htmlFor={props.labelText}>{props.labelText + (props.required == true ? '*' : '')}</InputLabel>
                    <div className={`MuiInputBase-root MuiInput-root MuiInput-underline w-full MuiInputBase-formControl MuiInput-formControl MuiInputBase-adornedStart ${props.error ? 'Mui-error Mui-error': ''}`}>
                        <div className="MuiInputAdornment-root MuiInputAdornment-positionStart"></div>
                        <CurrencyInput
                        onClick={props.onClick}
                         intlConfig={{ locale: 'es-CO'}}
                            className={props.inputClassName}
                            prefix={props.prefix?props.prefix:'$'}
                            maxLength={props.maxLength}
                            name={props.name}
                            id={props.name}
                            placeholder={props.placeholder}
                            value={props.value}
                            decimalSeparator="," 
                            groupSeparator="."
                            onBlur={props.onBlur}
                            readOnly={props.readOnly?props.readOnly:false}
                            allowNegativeValue={false}	
                            onValueChange={(value) => props.onChange(value)}
                        />
                        <p className="MuiFormHelperText-root MuiFormHelperText-filled Mui-focused"></p>
                    </div>
                    <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
                </FormControl>
        </div>
    )
}