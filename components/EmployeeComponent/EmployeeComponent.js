import React,{useReducer} from 'react';
import Container from '../Containers/Container';
import { useFormik } from 'formik';
import { BASE_URL_CLIENTS_SERVICE } from '../../config/variables';
import { alertService } from '../../service/AlertService';
import { useCookie } from '../../hooks/useStorage';
import { isValidEmail } from '../../utils/commonFunctions';

let todayEighteenYearsAgo=new Date();
todayEighteenYearsAgo.setFullYear(todayEighteenYearsAgo.getFullYear()-19);
todayEighteenYearsAgo.setMonth(12)
todayEighteenYearsAgo.setDate(31)

const initialState = {
    id: '',
    birthDate: todayEighteenYearsAgo,
    firstName: '',
    lastName: '',
    documentNumber: '',
    documentType: -1,
    phoneNumber: '',
    email: '',
    address: '',
    neighborhood: '',
    delete: false,
    add: true,
    edit: false
  }
  const reducer = (state, action) => {
    switch (action.type) {
      case 'add':
        return initialState;
      case 'delete':
        return action.payload
      case 'edit':
        return action.payload
      case 'set':
        return action.payload
      case 'close':
        return initialState;
      default:
        return state;
    }
  }

const EmployeeComponent=(props)=>{
  
    const [state, dispatch] = useReducer(reducer, initialState)
    const [token] = useCookie({key: 'goin-token'})

    const documentTypes = [
      { id: -1, name: "Seleccione una Opción" },
      { id: 0, name: "Cédula Ciudadania" },
      { id: 1, name: "Cédula Extranjeria" },
      { id: 2, name: "Pasaporte" },
    ]

    const formik = useFormik({
        initialValues: {
          firstName: state.firstName,
          lastName: state.lastName,
          documentType: state.documentType,
          documentNumber: state.documentNumber,
          email: state.email,
          birthDate: state.birthDate,
          phoneNumber: state.phoneNumber,
          address: state.address,
          neighborhood: state.neighborhood
        },
        enableReinitialize: true,
        validate: (values) => {
          const today = new Date();
          const errors = {}
          if (!values.firstName) {
            errors.firstName = 'Este campo es requerido';
          }
    
          if (!values.lastName) {
            errors.lastName = 'Este campo es requerido';
          }
    
          if (values.documentType < 0) {
            errors.documentType = 'Seleccione una opción valida';
          }
    
          if (!values.documentNumber) {
            errors.documentNumber = 'Este campo es requerido';
          }
    
          if (values.birthDate.getDate() == today.getDate() &&
            values.birthDate.getMonth() == today.getMonth() &&
            values.birthDate.getFullYear() == today.getFullYear()) {
            errors.birthDate = "El valor debe ser mayor a hoy";
          }
    
          if (!values.email) {
            errors.email = 'Este campo es requerido';
          } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
            errors.email = "Ingrese un email valido.";
          }
    
          if (!values.phoneNumber) {
            errors.phoneNumber = 'Este campo es requerido';
          } else if (!/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/.test(values.phoneNumber)) {
            errors.phoneNumber = 'Ingrese un número valido';
          }
    
          if (!values.address) {
            errors.address = 'Este campo es requerido';
          }
    
          if (!values.neighborhood) {
            errors.neighborhood = 'Este campo es requerido';
          }
          return errors;
        },
        onSubmit: (values) => {
          submitClient();
        },
      })

      const checkFieldValidation = (value, touched) => {
        if (touched && value) {
          return true;
        } else {
          return false;
        }
      }
      const handleDateChange = (value) => {
        formik.setFieldValue("birthDate", value);
      }

    const modalItems = [
        {
          name: "createCategoryForm",
          type: "horizontalForm",
          formItems: [
            {
              name: "firstName",
              type: "text",
              order: 1,
              labelText: "Nombres",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
              inputClassName: "rounded w-full ",
              minLength: 2,
          maxLength: 30,
          required: true,
          readOnly: false,
          onlyLetters:true,
              helperText: { value: formik.errors.firstName },
              error: { value: checkFieldValidation(formik.errors.firstName, formik.touched.firstName) },
              value: { value: formik.values.firstName },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "lastName",
              type: "text",
              order: 2,
              labelText: "Apellidos",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
              inputClassName: " rounded w-full ",
              minLength: 2,
              maxLength: 30,
              required: true,
              readOnly: false,
              onlyLetters:true,
              helperText: { value: formik.errors.lastName },
              error: { value: checkFieldValidation(formik.errors.lastName, formik.touched.lastName) },
              value: { value: formik.values.lastName },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "documentType",
              type: "select",
              order: 3,
              labelText: "Tipo de Documento",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
              inputClassName: " rounded w-full ",
              minLength: 2,
              maxLength: 30,
              required: true,
              readOnly: false,
              helperText: { value: formik.errors.documentType },
              error: { value: checkFieldValidation(formik.errors.documentType, formik.touched.documentType) },
              options: documentTypes,
              value: formik.values.documentType,
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "documentNumber",
              type: "text",
              order: 4,
              labelText: "Número de Identificación",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
              inputClassName: "rounded w-full ",
              minLength: 2,
              maxLength: 30,
              required: true,
              readOnly: false,
              helperText: { value: formik.errors.documentNumber },
              error: { value: checkFieldValidation(formik.errors.documentNumber, formik.touched.documentNumber) },
              value: { value: formik.values.documentNumber },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "email",
              type: "text",
              order: 5,
              labelText: "Email",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full noCapitalize ",
              inputClassName: " rounded w-full noCapitalize ",
              minLength: 2,
              maxLength: 30,
              required: true,
              readOnly: false,
              helperText: { value: formik.errors.email },
              error: { value: checkFieldValidation(formik.errors.email, formik.touched.email) },
              value: { value: formik.values.email },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "birthDate",
              type: "date",
              order: 7,
              labelText: "Fecha de Nacimiento",
              controlClasses: "w-full lg:w-1/2",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full pl-5 pr-5 lg:pr-14 h-full ",
              inputClassName: " rounded w-full lg:w-1/2 ",
              minLength: 2,
              maxLength: 10,
              required: true,
              readOnly: false,
              format: "dd/MM/yyyy",
              maxDate:todayEighteenYearsAgo,
              maxDateMessage:'El cliente debe ser mayor de edad',
              helperText: { value: formik.errors.birthDate },
              error: { value: checkFieldValidation(formik.errors.birthDate, formik.touched.birthDate) },
              value: { value: formik.values.birthDate },
              onChange: { value: handleDateChange },
              onBlur: { value: handleDateChange },
            },
            {
              name: "phoneNumber",
              type: "text",
              order: 6,
              labelText: "Número de Contacto",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
              inputClassName: " rounded w-full ",
              minLength: 2,
              maxLength: 30,
              required: true,
              readOnly: false,
              format: "",
              helperText: { value: formik.errors.phoneNumber },
              error: { value: checkFieldValidation(formik.errors.phoneNumber, formik.touched.phoneNumber) },
              value: { value: formik.values.phoneNumber },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "address",
              type: "text",
              order: 8,
              labelText: "Dirección",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
              inputClassName: " rounded w-full ",
              minLength: 2,
              maxLength: 30,
              required: true,
              readOnly: false,
              helperText: { value: formik.errors.address },
              error: { value: checkFieldValidation(formik.errors.address, formik.touched.address) },
              value: { value: formik.values.address },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "neighborhood",
              type: "text",
              order: 9,
              labelText: "Barrio",
              controlClasses: "w-full",
              labelClassName: "inline w-full",
              inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
              inputClassName: " rounded w-full ",
              minLength: 2,
              maxLength: 30,
              required: true,
              readOnly: false,
              helperText: { value: formik.errors.neighborhood },
              error: { value: checkFieldValidation(formik.errors.neighborhood, formik.touched.neighborhood) },
              value: { value: formik.values.neighborhood },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            }
          ],
          className: "w-full",
          order: 2
        },
       
      ];

      const findDocumentTypeById=(documentType)=>{
        const {id}=documentTypes.find((docType)=>docType.name===documentType)
        return id
      }

const handleCreateClient=async()=>{
    try{
        const res = await fetch(
          `${BASE_URL_CLIENTS_SERVICE}/api/Employee`,
          {
            body: JSON.stringify({
              firstName: formik.values.firstName,
              lastName: formik.values.lastName,
              documentNumber: formik.values.documentNumber,
              email: formik.values.email,
              birthDate: formik.values.birthDate,
              phoneNumber: formik.values.phoneNumber,
              address: formik.values.address,
              neighborhood: formik.values.neighborhood,
              documentType: findDocumentTypeById(formik.values.documentType),
              companyId:props.companyId,
              employeeType:0,
              mainContact:true,
            }),
            headers: {
              'accept': '*/*',
              'Content-Type': 'application/json-patch+json',
              Authorization: token
            },
            method: 'POST'
          }
        )
        const result = await res.json();
  
        if (result.success) {
          //setShowModal(false);
          props.setCreatedClientId(formik.values.documentNumber)
          alertService.success(`Cliente ${formik.values.firstName} creado correctamente.`);
          props.setShowClientModal(false)
          
          formik.resetForm()
        }
      }catch(error){
        //setShowModal(false);
       
        props.setCreatedClientId(null)
        alertService.error(`No se ha podido crear correctamente el cliente.`);
       
        props.setShowClientModal(false)
        
        formik.resetForm()
      }
}

const checkForm=()=>{
   
  if( (!formik.values.address || formik.values.address==='') || (!formik.values.documentNumber || formik.values.documentNumber==='') || (!formik.values.firstName ||formik.values.firstName==="") || (!formik.values.documentType ||formik.values.documentType===-1 ||formik.values.documentType==="Seleccione una Opción") || (!formik.values.email ||formik.values.email==='' || isValidEmail(formik.values.email)===false ) || (!formik.values.lastName ||formik.values.lastName==='') || (!formik.values.neighborhood ||formik.values.neighborhood==='')){
      return false
  }else{
   
      return true
  }
}

    return(<>
    <div className='flex flex-row justify-center items-center text-xl	'><h1>Nuevo empleado</h1></div>
    <Container containerClassName="w-full mt-4"
    items={modalItems}></Container>

<div className="bg-gray-50 px-4 py-3 mt-10 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  onClick={handleCreateClient}
                  type="button"
                  className={checkForm()?"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm":"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-400 text-base font-medium text-white hover:bg-green-500 pointer-events-none opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"}
                > Guardar </button>
                <button
                  onClick={  ()=>props.setShowClientModal(false)}
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                > Cancelar </button>
              </div>
    </>)
}

export default EmployeeComponent