import { Formik, useFormik } from "formik";
import usePassword from "../repositories/usePassword";
import { useCookieStorage } from "../hooks/useStorage";
import Head from 'next/head'
import { companyName,passwordRecoveryTitle } from "../config/variables";
import Router from "next/router";
import { useEffect ,useState} from "react";

const PasswordRecovery = () => {
    const { sendEmail,isLoading,sendEmailSuccess,error } = usePassword();
    const [successMessage,setSuccessMessage]=useState(false)
    const [errorMessage,setErrorMessage]=useState(false)
    const { setCookie } = useCookieStorage();
    const validate = (values) => {
        const errors = {};
        if (!values.recoveryEmail) {
          errors.recoveryEmail = "Campo requerido.";
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.recoveryEmail)
        ) {
          errors.recoveryEmail = "Ingrese un email valido.";
        }
        return errors;
    };
    const formik = useFormik({
        initialValues: {
            recoveryEmail: '',
        },
        validate,
        onSubmit: (values) => {
            sendEmail({ email: values.recoveryEmail});
        },
    })

    useEffect(() => {
      if(sendEmailSuccess){
        setSuccessMessage(true) 
        setCookie("recoveryEmail", formik.values.recoveryEmail);
        const a=setTimeout(() => {
            setSuccessMessage(false)
           formik.resetForm()
            
        }, 4000)
        return ()=>{clearTimeout(a)}
      }
     
      if(error){
        setErrorMessage(true) 
        const a=setTimeout(() => {
            setErrorMessage(false)
           formik.resetForm()
            
        }, 4000)
        return ()=>{clearTimeout(a)}
      }
     
     
    }, [sendEmailSuccess,error])
    

    return (
        <>
        <Head><title>{companyName}-{passwordRecoveryTitle}</title></Head>
            <div className="flex sm:w-full h-screen justify-center items-center bg-gray-100">
                <div className="w-full md:w-2/4  md:h-3/4 lg:h-3/4 lg:w-6/12	 bg-white p-10 md:p-4 border-2">
                    <div className="flex flex-col justify-items-start h-full md:justify-evenly">
                        <div className="my-3 font-bold text-xl">
                            Restablece tu contraseña
                        </div>
                        <hr/>
                        <div className="my-6 text-left font-normal text-md">
                            <span>Te enviaremos un mensaje de recuperación de tu cuenta, al correo registrado.</span>
                        </div>
                        <form method="POST" onSubmit={formik.handleSubmit} className="flex flex-col items-start w-full">
                        <div className="w-full h-28 md:h-15">
                        <label  htmlFor="recoveryEmail"
                                className="font-medium text-md font-nexa text-gray-700"
                        >
                            Correo
                        </label>
                        <input
                            id="recoveryEmail"
                            name="recoveryEmail"
                            type="email"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.recoveryEmail}
                            className="noCapitalize border border-gray-200 rounded-sm h-12 w-full focus:border-blue-500 outline-none text-sm p-2 text-sm font-nexa"
                            placeholder="example@gmail.com"
                        />
                        {formik.touched.recoveryEmail && formik.errors.recoveryEmail ? (
                            <div className="flex flex-col items-center w-full my-2">
                            <div className="bg-red-600 border border-red-400 text-white px-4 rounded text-sm font-nexa">
                                {formik.errors.recoveryEmail}
                            </div>
                            </div>
                        ) : null}
 {successMessage ?(
         
        <div className="flex flex-col items-center w-full my-2">
        <div className="bg-green-600 border border-green-400 text-white px-4 rounded text-sm font-nexa">
        Correo de recuperación enviado correctamente.
        </div>
        </div>
     ): null}
     {errorMessage ?(
         
         <div className="flex flex-col items-center w-full my-2">
         <div className="bg-red-600 border border-red-400 text-white px-4 rounded text-sm font-nexa">
         No se ha podido enviar el correo de recuperación correctamente.
         </div>
         </div>
      ): null}
                        </div>
                        <div className="w-full flex justify-end border-t my-4">
                            
                        </div>         
                        </form>
                        <div className="flex items-end justify-end">
                        <div onClick={()=>Router.push('/')} className="flex items-center justify-center mr-5 my-4 w-full md:w-full lg:w-1/4 h-10 bg-cancelBtn hover:bg-cancelBtnHover cursor-pointer rounded text-white text-xs font-nexa md:text-sm">
                                <button > Cancelar </button>
                            </div>
                            <button
                            onClick={formik.handleSubmit}
                                className="bg-loginBtn hover:bg-loginBtnHover rounded h-10 w-full md:w-full lg:w-1/4 text-white text-xs my-4 font-nexa md:text-sm"
                            >
                            {isLoading?'Enviando...':'Enviar'}
                            </button>  
                        </div>
                    
                    </div>
                </div>
            </div>
        </>
    )
}

export default PasswordRecovery;