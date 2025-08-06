import React from 'react';

class FormErrorsModal extends React.Component <any, any> {
    constructor(props: any){
        super(props);
    }

    render(){
        return (
            <div>
                <ul style={{listStyleType: 'none', margin:0, padding:0}}>
                {this.props.errors.map((error:string, index:number)  => {
                    const fieldName = error.split("-")[0];
                    const message = error.split("-")[1];
                    return <li><b>{fieldName}</b>{" - " + message}</li>   
                })}
                </ul> 
            </div>
        )
    }
}

export default FormErrorsModal