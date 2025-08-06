import React from "react"

class Image extends React.Component <any, any>{
    render(){
        return(
            <React.Fragment>
                <img 
                    src={this.props.imageUrl} alt="default" className="img-fluid" 
                    height={this.props.height}
                    width={this.props.width}
                    style={this.props.style} />
            </React.Fragment>
        )
    }
}

export default Image