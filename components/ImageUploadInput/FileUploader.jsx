import React, {useRef} from 'react'

const FileUploader = (props) => {
 
    
    const typeValidation=(file)=>{

        const fileTypes = props.id==='favicon'?['image/x-icon']:[
           
            "image/jpg",
            "image/jpeg",
            "image/pjpeg",
            "image/png",
            "image/svg+xml",
           
          ]
       
          return fileTypes.includes(file.type);


    }


    const handleFileInput = (e,name) => {
    
        // handle validations
        if( e.target.files.length>0){
            const file = e.target.files[0];

            if(!typeValidation(file)){
                
                props.setMessage({
                    state:'limit-error',
                    style:'text-red-600 text-sm	text-center mt-2',
                    text:'El archivo debe ser una imagen.'
                })
                props.onFileSelectError({ error: "File size cannot exceed more than 2MB." });

            } else{
                
                let filesizeToMB=(file.size  / (1024*1024)).toFixed(2);
   
                if(filesizeToMB > 5){
                    props.setMessage({
                        state:'limit-error',
                        style:'text-red-600 text-sm text-center mt-2',
                        text:'La imagen o icono debe pesar menos de 5MB.'
                    })
                  
                    props.formikField.setFieldValue(name?name:'image',null)
                }
              else {
                let img
                img = document.createElement("img");
          
                img.onload = function () {
                    {/*if((img.width > 200 || img.height > 200)){
                        props.setMessage({
                            state:'limit-error',
                            style:'text-red-600 text-sm text-center',
                            text:'El ancho y alto de la imagen debe ser menos a 200PX.'
                        })
                        props.onFileSelectError({ error: "File size cannot exceed more than 2MB" });
                        props.formikField.setFieldValue('image',null)
                    }else{
                        
                        var FR= new FileReader();
                        FR.addEventListener('load',function(e){
                            const encode=e.target.result
                            props.onFileSelectSuccess(encode);
                            props.formikField.setFieldValue('image',encode)
                            props.setMessage({
                                state:'limit-error',
                                style:'text-green-600 text-sm text-center',
                                text:'Imagen subida correctamente.'
                            })
                        })
                        FR.readAsDataURL(file)
                        
                    }*/}
                    var FR= new FileReader();
                    FR.addEventListener('load',function(e){
                        const encode=e.target.result
                        props.onFileSelectSuccess(encode);
                        props.formikField.setFieldValue(name?name:'image',encode)
                        props.setMessage({
                            state:'limit-error',
                            style:'text-green-600 text-sm text-center mt-2',
                            text:`${props.name?props.name:'Imagen'} subida correctamente.`
                        })
                    })
                    FR.readAsDataURL(file)
                  };
          
                img.src = URL.createObjectURL(file);
                
                }
            }



        }else{
            props.setMessage({
                state:null,
                style:null,
                text:null
            })
            props.onFileSelectSuccess(null);
            props.formikField.setFieldValue(name?name:'image',null)
          return 
        }
      
        
      };

    return (
        <>
        <label htmlFor={props.id} className="cursor-pointer w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500  sm:w-auto sm:text-sm">
    <i className="fa fa-cloud-upload"></i>{props.btnText?props.btnText:'Agregar imagen'}
</label>
 <input id={props.id} type="file" className='file-upload' onChange={(e)=>handleFileInput(e,props.id)} accept={props.acceptedFiles?props.acceptedFiles.toString():".jpg, .jpeg, .png"}></input>
        </>
            
           
           
        
    )
}
export default FileUploader