import { CircularProgress } from '@material-ui/core';
import { Formik, useFormik } from "formik";
import { useState,useEffect } from "react";
import usePassword from "../repositories/usePassword";

const RestorePassword = () => {
  const { setNewPassword,newPasswordSuccess,errorNewPassword,isLoadingNewPassword } = usePassword();
  const [successMessage,setSuccessMessage]=useState(false)
    const [errorMessage,setErrorMessage]=useState(false)
  const validate = (values) => {
    const errors = {};
  
     if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*(\W|_)).{5,}$/.test(values.confirmPassword)){
        
        errors.confirmPassword = 'La contraseña debe incluir una letra mayúscula,una minúscula , un símbolo  y números';
     }
    if (!values.newPassword) {
      errors.newPassword = "Este campo es requerido.";
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = "Este campo es requerido.";
    } else if (values.newPassword !== values.confirmPassword) {
      errors.confirmPassword = "Las contraseñas no coinciden.";
    }

    return errors;
  };
  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validate,
    onSubmit: (values) => {
      setNewPassword( formik.values.newPassword );
    },
  });
  
  useEffect(() => {
    if(newPasswordSuccess){
      setSuccessMessage(true) 
      //setCookie("recoveryEmail", formik.values.recoveryEmail);
      const a=setTimeout(() => {
          setSuccessMessage(false)
         formik.resetForm()
          
      }, 4000)
      return ()=>{clearTimeout(a)}
    }
   
    if(errorNewPassword){
      setErrorMessage(true) 
      const a=setTimeout(() => {
          setErrorMessage(false)
         formik.resetForm()
          
      }, 4000)
      return ()=>{clearTimeout(a)}
    }
   
   
  }, [newPasswordSuccess,errorNewPassword])
  return (
    <>
      <div className="flex w-full h-screen justify-center items-center bg-gray-100">
        <div className="w-3/4 h-3/4 md:w-2/3 lg:w-1/3 bg-white border-2">
          <div className="flex flex-col h-full">
            <div className="font-bold p-6 h-10 flex items-center justify-center bg-goInDarkColor text-white">
              Crear nueva contraseña
            </div>
            <div className="pt-2 pl-5 pr-5 h-full">
              <div className="my-6 text-left font-normal">
                <span>Por favor ingresa una nueva contraseña</span>
              </div>
              <form
                method="POST"
                onSubmit={formik.handleSubmit}
                className="flex flex-col items-start w-full"
              >
                <div className="w-full h-28">
                  <label
                    htmlFor="newPassword"
                    className="font-medium text-sm font-nexa text-gray-700"
                  >
                    Nueva Contraseña*
                  </label>
                  <input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.newPassword}
                    className="border border-gray-200 rounded-sm h-8 w-full focus:border-blue-500 outline-none text-sm p-2 text-sm font-nexa"
                    placeholder="Nueva Contraseña"
                  />
                  {formik.touched.newPassword && formik.errors.newPassword ? (
                    <div className="flex flex-col items-center w-full my-2">
                      <div className="bg-red-600 border border-red-400 text-white px-4 rounded text-sm font-nexa">
                        {formik.errors.newPassword}
                      </div>
                    </div>
                  ) : null}
                </div>
                <div className="w-full h-28">
                  <label
                    htmlFor="confirmPassword"
                    className="font-medium text-sm font-nexa text-gray-700"
                  >
                    Confirmar Contraseña*
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.confirmPassword}
                    className="border border-gray-200 rounded-sm h-8 w-full focus:border-blue-500 outline-none text-sm p-2 text-sm font-nexa"
                    placeholder="Nueva Contraseña"
                  />
                  {formik.touched.confirmPassword &&
                  formik.errors.confirmPassword ? (
                    <div className="flex flex-col items-center w-full my-2">
                      <div className="bg-red-600 border border-red-400 text-white px-4 rounded text-sm font-nexa">
                        {formik.errors.confirmPassword}
                      </div>
                    </div>
                  ) : null}
                  {successMessage ?(
         
         <div className="flex flex-col items-center w-full my-2">
         <div className="bg-green-600 border border-green-400 text-white px-4 rounded text-sm font-nexa">
         Se ha enviado un correo de confirmación de cambio de contraseña.
         </div>
         </div>
      ): null}
      {errorMessage ?(
          
          <div className="flex flex-col items-center w-full my-2">
          <div className="bg-red-600 border border-red-400 text-white px-4 rounded text-sm font-nexa">
          No se ha podido enviar el correo de confirmación de cambio de contraseña.
          </div>
          </div>
       ): null}
       {isLoadingNewPassword?<CircularProgress></CircularProgress>:null}
                </div>
                <div className="w-full flex justify-end border-t my-4">
                  <div className="w-1/2 flex items-center">
                    {/*  <img src="/images/Layer2.png" className="w-3/4 h-3/4" /> */}
                  </div>
                  <div className="w-1/2">
                    <button
                      type="submit"
                      className="bg-loginBtn hover:bg-loginBtnHover rounded h-10 w-full text-white text-xs my-4 font-nexa md:text-sm"
                    >
                      Confirmar
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RestorePassword;
