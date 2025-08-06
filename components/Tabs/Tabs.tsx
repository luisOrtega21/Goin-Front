import React from "react"
import MainContainer from "../Containers/MainContainer";
import Tab from "./Tab"

class Tabs extends React.Component <any, any>{
    constructor(props: any) {
        super(props);
    
        this.state = {
          activeTab: this.props.active
        };
    }

    onClickTabItem = (tab: any) => {
        this.setState({ activeTab: tab });
    }

    render(){
        return(
            <div>
                <ul className={this.props.className} style={this.props.style}>
                    {this.props.items?.sort((a: any, b: any) => a.order - b.order).map( (item: any)  => (
                        <Tab nameClass={item.nameClass} activeTab={this.state.activeTab} name={item.name} onClick={this.onClickTabItem}></Tab> 
                    ))}
                </ul>
                <div className="tab-content container">
                    {this.props.childrens.map((child: any) => {
                        if(child.name === this.state.activeTab){
                            return <MainContainer items={child.containerItems}></MainContainer>;
                        }
                    })}
                </div>
            </div>
        )
    }
}

export default Tabs