import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import InputLabel from '@material-ui/core/InputLabel';
import InputAdornment from '@material-ui/core/InputAdornment';
import Input from '@material-ui/core/Input';
import { maxLengthText, minLengthText } from '../../config/variables';
import { isLetterKey } from '../../utils/commonFunctions';

export default function InputControl (props){
    
    return (
        <div className={props.inputContainerClassName}>
                <FormControl className={props.controlClasses} variant="standard">
                    <InputLabel htmlFor={props.labelText}>{props.labelText + (props.required == true ? '*' : '')}</InputLabel>
                    <Input
                        onKeyPress={props.onlyLetters&&isLetterKey}
                        name={props.name}
                        id={props.name}
                        value={props.value}
                        error={props.error}
                        onChange={props.onChange}
                        className={props.inputClassName}
                        onBlur={props.onBlur}
                        required={props.required}
                        readOnly={props.readOnly}
                        ref={props.ref}
                        type={props.type}
                        placeholder={props.placeholder}
                        disabled={props.disabled}
                        inputProps={{ maxLength:props.maxLength?props.maxLength:maxLengthText,
                        minLength:props.minLength?props.minLength:minLengthText  }}
                            
                        startAdornment={props.adornment?<InputAdornment position={props.position}>{props.adornment}</InputAdornment>:null}
                    />
                    <FormHelperText >{props.error ? props.helperText : null}</FormHelperText>
                </FormControl>
        </div>
    )
}



