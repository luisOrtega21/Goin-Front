import React from "react"
import {Features} from "../Authenticated/Features";
import Button from "../Button/Button";
import ButtonIcon from "../Button/ButtonIcon";
import HorizontalForm from "../Form/HorizontalForm";
import FontIcon from "../Icons/FontIcon";
import Image from "../Image/Image";
import Modal from "../Modals/Modal";
import Table from "../Table/Table";
import Tabs from "../Tabs/Tabs";

class MainContainer extends React.Component <any, any>{
    resolveItemType(item: any){
        switch(item.type){
            case "horizontalForm": 
                return <HorizontalForm items={item.formItems} />;
            break;
            case "tabs": 
                return <Tabs active={item.active} style={item.style} className={item.className} childrens={item.childrens} items={item.items}></Tabs>;
            break;
            case "image":
                return <Image style={item.style} imageUrl={item.imageUrl} />;
            break;
            case "title1": 
                return <h1 style={item.style}> {item.value} </h1>;
            break;
            case "title2": 
                return <h2 style={item.style}> {item.value} </h2>;
            break;
            case "title3": 
                return <h3 style={item.style}> {item.value} </h3>;
            break;
            case "title4": 
                return <h4 style={item.style}> {item.value} </h4>;
            break;
            case "title5": 
                return <h5 style={item.style}> {item.value} </h5>;
            break;
            case "title6": 
                return <h6 style={item.style}> {item.value} </h6>;
            break;
            case "table":
                return <Table   style={item.style} 
                                headers={item.headers} 
                                items={item.items}
                                containerClassName={item.containerClassName}
                                tableClassName={item.tableClassName}
                                tHeadClassName={item.tHeadClassName} />;
            break;
            case "br": 
                return <br></br>;
            break;
            case "paragraph": 
                return <p>{item.value}</p>;
            break;
            case "button":
                return <Button  style={item.style} 
                                name={item.btnName} 
                                className={item.className}
                                handleClick={item.handleClick}></Button>;
            break;
            case "icon":
                return <ButtonIcon  className={item.className}
                                    style={item.style}
                                    name={item.btnName}
                                    icon={item.icon}
                                    handleClick={item.handleClick}
                                    iconStyle = {item.iconStyle}
                                    disabled = {item.disabled}
                                    right={item.right} ></ButtonIcon>
            break;
            case "features":
                return <Features modulesValues={item.objectModules} 
                                 handleClick={item.onChange.value} ></Features> 
            break;
            case "fontIcon": 
                return <FontIcon id={item.id} 
                                 style={item.iconStyle} 
                                 icon={item.icon} 
                                 iconClassName={item.iconClassName}
                                 click={item.click}
                                 selected= {item.selected}></FontIcon>
            break;
            case "modal": 
                return <Modal show={item.show} 
                              className={item.className}
                              style={item.style}
                              template={item.template} 
                              arguments={item.arguments}
                              modalDescription={item.modalDescription}
                              modalTitle={item.modalTitle}
                              buttonName={item.buttonName}
                              buttonClassName={item.buttonClassName}
                              buttonStyles={item.buttonStyles}
                              handleClick={item.handleClick}></Modal>;               
            break;
            default:
                return <MainContainer click={item.click} name={item.name} items={item.containerItems} className={item.className} style={item.style}></MainContainer>
                break;
        }
    }

    render(){
        return(
            <div id={this.props.name} onClick={this.props.click} className={this.props.className} style={this.props.style}>
                {this.props.items?.sort((a: any, b: any) => a.order - b.order).map( (itm: any)  => (
                    this.resolveItemType(itm)
                ))} 
            </div>
        )
    }
}

export default MainContainer