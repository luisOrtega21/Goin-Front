import React from "react"

class LabelHeader extends React.Component{
    render(){
        return(
            <div>
                <label style={{color: "red"}}>{this.props.Text}</label>
            </div>
        )
    }
}

export default LabelHeader