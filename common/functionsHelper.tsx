export default  class CommonFunctions {
     static RequiredField(required: boolean): React.ReactNode {
        if(required){
            const requiredSign = "* ";
            return <span>{requiredSign}</span>
        }
        else
        {
            return null;
        }
    }

    static ErrorContainer(message:string, visible:boolean): React.ReactNode {
        if(visible){
            return  <div className="errorContainer">
                    <span style={{color:"crimson"}}>{message}</span>
                </div>
        }
        else
        {
            return null;
        }
    }
}