import React, { useState } from "react";
import FileUploader from "./FileUploader";
const ImageUploadInput = (props) => {
  
  const id=props.id
const formikField= props.formikSetter
  const [selectedFile, setSelectedFile] = useState(null);

    
const [message,setMessage]=useState({
    state:null,
    style:null,
    text:null
})
  const [error,setError]=useState(false)
  const [success,setSuccess]=useState(false)
let advice=null
if(message.state==='limit-error'){
advice=<p className={message.style}>{message.text}</p>
}
  return (
    <div  className={props.className}>
     
        

        <FileUploader
        acceptedFiles={props.acceptedFiles}
        name={props.name}
        id={props.id}
        btnText={props.btnText}
        setMessage={setMessage}
        formikField={formikField}
          onFileSelectSuccess={(file) => {
          
            setSelectedFile(file)
             setError(false)
            setSuccess(true)}}
          onFileSelectError={({ error }) => {
            setSuccess(false)  
            
setSelectedFile(null)

        }}
        />

       
      
      {advice}
     
    </div>
  );
};

export default ImageUploadInput