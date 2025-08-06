import React, { useState } from 'react';
import LabelBody from './LabelBody';

export default function InputText(props) {
    return(
        <div className={props.inputComponentClassName}>
            <LabelBody required={props.required} className={props.labelClassName} Text={props.labelText} For={props.name}></LabelBody>
            <div className={props.inputContainerClassName}>
                <input  className={props.inputClassName + " " + (props.displayError ? 'input-has-error': '')}
                        type="text" 
                        value={props.value} 
                        minLength={props.minLength} 
                        maxLength={props.maxLength}  
                        readOnly={props.readOnly}
                        error={props.error}
                        name={props.name}
                        placeholder={props.placeholder}
                        onBlur={e => props.onBlur(e, props.validations, props.displayError, props.errorToShow, props.friendlyName)}
                        onChange={e => props.onChange(e, props.validations, props.displayError, props.errorToShow, props.friendlyName)} />
                        {
                            
                        }
            </div>
        </div>
    )
}