import React, { useState } from 'react';

export default function LabelBody(props) {
    return(
        <div style={props.style} className={props.className}>
            <label className="labelTextColor"  htmlFor={props.For}>{props.Text}</label>
        </div>
    )
}