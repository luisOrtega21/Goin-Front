import React, { useState } from "react";
import Button from "../Button/Button";
import ButtonIcon from "../Button/ButtonIcon";
import FormErrorsModal from "./FormErrorsModal";

class Modal extends React.Component<any, any> {
    constructor(props: any) {
        super(props);
        
    }

    render(){
      
        const setShowHideModal = this.props.show ? 'modal display-block' : 'modal display-none';
        return(
            <div className={setShowHideModal}>
                <section style={this.props.style} className={this.props.className + " " + "modal-main"}>
                    <div>
                        <h3 style={{textAlign:"center", color:"crimson"}}><em>{this.props.modalTitle}</em></h3>
                        <hr></hr>
                        <p>{this.props.modalDescription}</p>
                    </div>
                    {this.resolveTemplateToShowContent(this.props.arguments, this.props.template)}
                {<Button style={this.props.buttonStyles} handleClick={this.props.handleClick} className={this.props.buttonClassName} name={this.props.buttonName} ></Button>}
            </section>
        </div>
        )
    }


    resolveTemplateToShowContent(values: string[], templateName: string): React.ReactNode {
        switch (templateName) {
            case "form-errors":
                return <FormErrorsModal errors={values}></FormErrorsModal>
                break;
            default:
                break;
        }
    }
}

export default Modal;