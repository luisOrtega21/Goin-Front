import react from 'react'
import { useEffect, useState } from 'react'
import InputText from './InputText';
import TextField from '@material-ui/core/TextField';
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import InputLabel from '@material-ui/core/InputLabel';
import InputAdornment from '@material-ui/core/InputAdornment';
import Input from '@material-ui/core/Input';
import { TextareaAutosize } from '@material-ui/core';


export default function InputControl (props){

    return (
        <div className={props.inputContainerClassName}>
            <FormControl>
                    <InputLabel htmlFor={props.labelText}>{props.labelText + (props.required == true ? '*' : '')}</InputLabel>
                        <TextareaAutosize aria-label={props.labelText}
                                         minRows={props.minRows}
                                         maxRows={props.maxRows}
                                         placeholder={props.placeholder}
                        />
                    <FormHelperText>{props.helperText}</FormHelperText>
            </FormControl>
        </div>

    )
}