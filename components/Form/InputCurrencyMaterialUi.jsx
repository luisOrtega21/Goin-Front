import {
  FormControl,
  FormHelperText,
  InputLabel,
 
} from "@mui/material";
import React from "react";
import NumberFormat from "react-number-format";
import TextField from "@mui/material/TextField";



const InputCurrencyMaterialUi = (props) => {

    const NumberFormatCustom = React.forwardRef(function NumberFormatCustom(props, ref) {
   
        const { onChange, ...other } = props;
      
        return (
          <NumberFormat
            {...other}
            getInputRef={ref}
            onValueChange={(values) => {
              onChange({
                target: {
                  name: props.name,
                  value: values.value,
                },
              });
            }}
            thousandSeparator
            isNumericString
            prefix="$"
          />
        );
      });

  return (
    <div className={props.inputContainerClassName}>
      <FormControl className={props.controlClasses}>
        <InputLabel
          className="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiFormLabel-filled"
          htmlFor={props.labelText}
        >
          {props.labelText + (props.required == true ? "*" : "")}
        </InputLabel>
        <div
          className={`MuiInputBase-root MuiInput-root MuiInput-underline w-full MuiInputBase-formControl MuiInput-formControl MuiInputBase-adornedStart ${
            props.error ? "Mui-error Mui-error" : ""
          }`}
        >
          <div className="MuiInputAdornment-root MuiInputAdornment-positionStart"></div>
          <NumberFormat
            customInput={TextField}
            onClick={props.onClick}
            //intlConfig={{ locale: "es-CO" }}
            className={props.inputClassName}
            prefix={props.prefix ? props.prefix : "$"}
            inputProps={{maxLength:props.maxLength}}
            name={props.name}
            id={props.name}
            placeholder={props.placeholder}
            value={props.value}
            thousandSeparator='.'
            decimalSeparator=","
            onBlur={props.onBlur}
            disabled={props.readOnly ? props.readOnly : false}
            onClickCapture={props.onClick}
            allowNegative={false}
            allowLeadingZeros={false}
            onValueChange={(value) => {
              
                props.onChange(value.value)}}
            variant="standard"
          />{" "}
        </div>
        <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
      </FormControl>
    </div>
  );
};
export default InputCurrencyMaterialUi;
