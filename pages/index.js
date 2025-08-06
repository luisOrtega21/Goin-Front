import { useFormik } from "formik";
import useAuth from "../repositories/useAuth";
import { companyName } from "../config/variables";
import Head from 'next/head'
import Image from 'next/image'
import loginImg from "../public/images//Layer2.png"
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useState } from "react";

const Home = () => {
  const { logIn, loadingLogIn, errorLogIn } = useAuth();
const [showPassword,setShowPassword]=useState(false)
  const validate = (values) => {
    const errors = {};
    if (!values.email) {
      errors.email = "Campo requerido.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
    ) {
      errors.email = "Ingrese un email valido.";
    }
    if (!values.password) {
      errors.password = "Campo requerido.";
    }
    return errors;
  };
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validateOnBlur: false,
    validate,
    onSubmit: async (values) => {
      try {
        await logIn({ email: values.email, password: values.password });
      } catch (error) {
        console.log({ error })
      }
    },
  });

  return (
    <>
      <Head>
        <title>{companyName}-Iniciar Sesión</title>
      </Head>
      <div className="flex sm:w-full h-screen justify-center">
        <div
          className=" sm:bg-cover bg-no-repeat bg-center w-4/5 h-screen opacity-70 hidden md:block"
          style={{ backgroundImage: "url(/images/login2.jpg)" }}
        ></div>
        <div className="flex flex-col items-center justify-center w-11/12">
          <div className='flex flex-col items-center mb-5'>
            <div className="w-2/5 mb-5	   ">
            <Image src={loginImg}  alt="loginImg" ></Image>
            </div>
        
            <p className="text-sm font-bold my-2 font-nexa">Bienvenidos</p>
          </div>

          <div className="flex flex-col items-start w-4/5 md:w-3/6 lg:w-2/5 xl:w-1/3">
            <div>

              <h1 className="text-2xl font-bold my-2 font-nexa">
                Iniciar sesión
              </h1>
            </div>

            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col items-start w-full"
            >
              <label
                htmlFor="email"
                className="font-medium	text-sm font-nexa text-gray-700"
              >
                Correo
              </label>

              <input
                id="email"
                name="email"
                type="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                className="border border-gray-200 rounded-sm h-8 w-full focus:border-blue-500 outline-none my-2 text-sm p-2 font-nexa noCapitalize"
                placeholder="example@gmail.com"
              />
              {formik.touched.email && formik.errors.email ? (
                <div className="flex flex-col items-center w-full">
                  <div className="bg-red-600 border border-red-400 text-white px-4  rounded text-sm font-nexa">
                    {formik.errors.email}
                  </div>
                </div>
              ) : null}
              <label
                htmlFor="password"
                className="font-medium text-sm font-nexa text-gray-700"
              >
                Contraseña
              </label>

              <div  className="flex items-center justify-between border border-gray-200 rounded-sm h-8 w-full focus:border-blue-500 outline-none my-2 text-sm  p-2 font-nexa noCapitalize">
   
              <input
               
               name="password"
               type={showPassword?'text':"password"}
               onChange={formik.handleChange}
               onBlur={formik.handleBlur}
               value={formik.values.password}
               className="w-full"
               placeholder="*********"
             ></input>
 <i className="cursor-pointer" onClick={()=>setShowPassword(!showPassword)}>{showPassword?<VisibilityIcon fontSize="small"/>:<VisibilityOffIcon fontSize="small"/>}</i>
  </div>

           
              {formik.touched.password && formik.errors.password ? (
                <div className="flex flex-col items-center w-full my-2">
                  <div className="bg-red-600 border border-red-400 text-white px-4  rounded text-sm font-nexa">
                    {formik.errors.password}
                  </div>
                </div>
              ) : null}

              {errorLogIn && (
                <div className="flex flex-col items-center w-full">
                  <div className="bg-red-600 border border-red-400 text-white px-4  rounded text-sm font-nexa">
                    Usuario o contraseña incorrecta. Por favor ingresa los datos
                    nuevamente.
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="bg-loginBtn hover:bg-loginBtnHover rounded h-10 w-full text-white text-xs my-2 font-nexa md:text-sm"
              >
                {loadingLogIn ? "Iniciando..." : "Iniciar sesión"}
              </button>
             
              <a href="./password-recovery" className="text-center block w-full font-nexa hover:underline text-sm">
                ¿Olvidaste tu contraseña?
              </a>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
