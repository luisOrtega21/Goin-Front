import React, { useState, useEffect, useReducer, useRef } from 'react';
import MasterView from "../../components/MasterView/MasterView";
import Footer from "../../components/Footer/Footer";
import EditIcon from '@material-ui/icons/Edit';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import Modal from '../../components/Modals/Modal';
import Container from '../../components/Containers/Container';
import LocalCafeRoundedIcon from '@material-ui/icons/LocalCafeRounded';
import WarningIcon from '@material-ui/icons/Warning';
import { alertService } from '../../service/AlertService';
import { useFormik } from 'formik';
import LayoutMain from '../../components/layouts/LayoutMain';
import Head from 'next/head'
import { companyName , productTitle, BASE_URL_INGREDIENTS_SERVICE, BASE_URL_PROVIDERS_SERVICE, providerTitle } from '../../config/variables';
import { Handyman } from '@mui/icons-material';
import { useCookie } from '../../hooks/useStorage';
import {capitalize,isValidEmail,parseCookie} from '../../utils/commonFunctions'
import { selectOption } from '../../config/variables';
import LaunchIcon from '@mui/icons-material/Launch';
import providerIcon from '../../public/images/paquetes.png'
import useUser from '../../hooks/useUser';
import { useQuery } from 'react-query';

const initialState = { id: '', nameCompany: '',
  nit:"",
  rut: "",
  chamberOfCommerce: "",
  address: "",
  email: "",
  productOrService: "",
  providerContacts:[{
    firstName: '',
    lastName: '',
    phoneNumber: '',
    documentType: selectOption,
    documentNumber: '',
    email: '',
   
  }],
  delete: false}

const reducer = (state, action ) => {
  switch (action.type) {
    case 'add':
      return initialState;
    case 'delete':
      return action.payload
    case 'edit':  
      return action.payload
    case 'set':  
      return action.payload
     case 'showContact':
     return  action.payload
    case 'close':  
      return initialState;
    default:
        return state;
  } 
}

const Providers = () => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const [companies, setCompanies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [readOnly,setReadOnly]=useState(false)
  const [contactValue,setContactValue]=useState('Complete los siguientes campos.')
  
  const {isAdmin}=useUser()
  const [error, setError] = useState('');
  const [token] = useCookie({ key: 'goin-token' })


 const {data:result,isLoading,refetch} =useQuery("providers", async () => {
  const res = await fetch(`${BASE_URL_PROVIDERS_SERVICE}/api/Provider`, {
      headers: { Authorization: token }
  })
  return await res.json()
})

  useEffect(() => {

if(result){
  const resolve=result.map((res)=>{
    
    const resolveError=res.providerContacts.map((contact)=>{
      
      
      contact.firstName=capitalize(contact.firstName)
      contact.lastName=capitalize(contact.lastName)
    
      return {...contact}
    })
    res.address=capitalize(res.address)
    res.nameCompany=capitalize(res.nameCompany)
    res.productOrService=capitalize(res.productOrService)
    res.providerContacts=resolveError
    return res
  })
  
  setCompanies(resolve);
}
    //if(!showModal){
      //refetch()
    //}
     
  }, [showModal,result,refetch])  

  
  const [headers, setHeaders] = useState([
    { field: 'nameCompany', headerName: 'Compañía', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Compañía'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.60
    },
    { field: 'address', headerName: 'Dirección', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Dirección'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      sortable:false,
      flex: 0.50
    },
    { field: 'productOrService', headerName: 'Servicio', editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Servicio'}
      </strong>
    ),
    align:'center',
    headerAlign: 'center',
    flex: 0.50
  },
  { field: 'nit', headerName: 'Nit', editable: false, 
  renderHeader: (params) => (
    <strong>
      {'Nit'}
    </strong>
  ),
  align:'center',
  headerAlign: 'center',
  flex: 0.50
},
{ field: 'providerContacts', headerName: 'Contactos', editable: false, 
renderHeader: (params) => (
  <strong>
    {'Contactos'}
  </strong>
),
align:'center',
headerAlign: 'center',
sortable:false,
flex: 0.50,
renderCell: (params) => {
      
  return (
  <LaunchIcon className='cursor-pointer' onClick={() => showContacts(params)} ></LaunchIcon>
  );
}
},
    {field: 'Acciones', headerName: '', headerClassName: 'hideColumn' ,editable:false, disableClickEventBubbling: true, sortable: false, 
      renderHeader: (params) => (
        <strong> {'Acciones'}</strong>
      ),
      headerAlign: 'center',
      align:'center',
      flex: 0.50,
      disableColumnMenu: true,
      renderCell: (params) => {
      
        return (
          <div className="d-flex justify-content-between align-items-center" className={"cursor-pointer"}>
            <EditIcon className={"text-green-800 mr-4"} onClick={() => {handleEdit(params)
           }} />
            {!isAdmin  ? null : <DeleteOutlineOutlinedIcon className={"text-red-400"} onClick={() => handleDelete(params)} />}
          </div>
        );
      }
    }
  ]);
  const formik = useFormik({
    
    initialValues: {
    nameCompany: state.nameCompany,
  nit: state.nit,
  rut: state.rut,
  chamberOfCommerce: state.chamberOfCommerce,
  address: state.address,
  email: state.email,
  productOrService: state.productOrService,
  providerContacts:[...state?.providerContacts]
    },
    enableReinitialize: true,
    validate: (values) => {
      
      const today = new Date();
      const errors = {}
      if (!values.nameCompany) {
        errors.nameCompany = 'Este campo es requerido';
      }

      if (!values.nit) {
        errors.nit = 'Este campo es requerido';
      }

      if (!values.rut) {
        errors.rut = 'Este campo es requerido';
      }

      if (!values.chamberOfCommerce) {
        errors.chamberOfCommerce = 'Este campo es requerido';
      }

      if (!values.address) {
        errors.address = 'Este campo es requerido';
      }


      if (!values.email) {
        errors.email = 'Este campo es requerido';
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
        errors.email = "Ingrese un email valido.";
      }

      if (!values.productOrService) {
        errors.productOrService = 'Este campo es requerido';
      }

      if(values.providerContacts[0].firstName===''){
        
      }
  

      return errors;
    },
    onSubmit: (values) => {
      submitClient();
    },
  })
 
  const title = "Proveedores";
  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  const modalIcon = <img src={providerIcon.src} width={30}></img>
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = " flex-shrink-0 flex items-center justify-center h-12 w-12sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = " flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"
  const modalContainerClasses = "w-full md:w-4/5"

  const documentTypes = [
    { id: -1, name: "Seleccione una Opción" },
    { id: 0, name: "Cédula Ciudadania" },
    { id: 1, name: "Cédula Extranjeria" },
    { id: 2, name: "Pasaporte" },
  ]
 
  const handleAdd = () => {
    setReadOnly(false)
    dispatch({ type: 'add' })
    setModalTitle('Agregar Proveedor');
    setShowModal(true);
  }

const showContacts=(params)=>{
  setContactValue('')
    const rowValues = (params.row)===undefined?params:params.row;
    if(rowValues.providerContacts[0].documentType===0){
      rowValues.providerContacts[0].documentType="Cédula Ciudadania"
    }
   
    if(rowValues.providerContacts[0].documentType===1){
      rowValues.providerContacts[0].documentType="Cédula Extranjeria"
    }
    if(rowValues.providerContacts[0].documentType===2){
      rowValues.providerContacts[0].documentType="Pasaporte"
    }

    setModalTitle('Contacto del proveedor');
    const payload = {
      id: rowValues['id'],
      nameCompany: rowValues['nameCompany'],
      nit: rowValues['nit'],
      rut: rowValues['rut'],
      chamberOfCommerce: rowValues['chamberOfCommerce'],
      address: rowValues['address'],
      email: rowValues['email'],
      productOrService: rowValues['productOrService'],
      providerContacts: (params.row)===undefined?[...params.providerContacts]:[...params.row.providerContacts],
      showContact:true
    }
    setReadOnly(true)
    dispatch({ type: 'showContact', payload: payload })
    setShowModal(true);
}

  const handleEdit = (params) => {
    
    setReadOnly(false)
    const rowValues = (params.row)===undefined?params:params.row;
    if(rowValues.providerContacts[0].documentType===0){
      rowValues.providerContacts[0].documentType="Cédula Ciudadania"
    }
   
    if(rowValues.providerContacts[0].documentType===1){
      rowValues.providerContacts[0].documentType="Cédula Extranjeria"
    }
    if(rowValues.providerContacts[0].documentType===2){
      rowValues.providerContacts[0].documentType="Pasaporte"
    }

    setModalTitle('Editar proveedor' + ' ' + rowValues['nameCompany']);
    const payload = {
      id: rowValues['id'],
      nameCompany: rowValues['nameCompany'],
      nit: rowValues['nit'],
      rut: rowValues['rut'],
      chamberOfCommerce: rowValues['chamberOfCommerce'],
      address: rowValues['address'],
      email: rowValues['email'],
      productOrService: rowValues['productOrService'],
      providerContacts: (params.row)===undefined?[...params.providerContacts]:[...params.row.providerContacts]
    }
    dispatch({ type: 'edit', payload: payload })
    setShowModal(true);
  }

  const handleDelete = (params) => {
    setReadOnly(false)
    const rowValues = (params.row)===undefined?params:params.row;
    setModalTitle('Eliminar Proveedor');

    const payload = {
      id: rowValues['id'],
      nameCompany: rowValues['nameCompany'],
      nit: rowValues['nit'],
      rut: rowValues['rut'],
      chamberOfCommerce: rowValues['chamberOfCommerce'],
      address: rowValues['address'],
      email: rowValues['email'],
      productOrService: rowValues['productOrService'],
      providerContacts: (params.row)===undefined?[...params.providerContacts]:[...params.row.providerContacts],
      delete: true
    }

    dispatch({ type: 'delete', payload: payload });
    setShowModal(true);
  }

  const submitCategory = async (event) => {
    if (state.id === undefined || state.id == 'undefined') {
      return;
    }

    if (formik.values.name === '') {
      const payload =
      {
        id: state.id,
        name: formik.values.name,
        delete: state.delete
      }
      dispatch({ type: 'error' })
      return;
    }

    if (state.id !== '' && !state.delete) {
      const providerContactsToString=formik.values.providerContacts.map((contact)=>{
        contact.documentNumber= contact.documentNumber.toString()
        contact.phoneNumber=contact.phoneNumber.toString()
        if(contact.documentType==="Cédula Ciudadania"){
          contact.documentType=0
        }
     
        if(contact.documentType==="Cédula Extranjeria"){
          contact.documentType=1
        }
        if(contact.documentType==="Pasaporte"){
          contact.documentType=2
        }
        
        return contact
      })
      try{
        const res = await fetch(
          `${BASE_URL_PROVIDERS_SERVICE}/api/Provider/ProviderId?id=${state.id}`,
          {
            body: JSON.stringify({
              nameCompany: formik.values.nameCompany,
              nit: formik.values.nit,
              rut: formik.values.rut,
              chamberOfCommerce: formik.values.chamberOfCommerce,
              address: formik.values.address,
              email: formik.values.email,
              productOrService: formik.values.productOrService,
              providerContacts: providerContactsToString,
              id: state.id
            }),
            headers: {
              'accept': '*/*',
              'Content-Type': 'application/json-patch+json',
              Authorization: token
            },
            method: 'PUT'
          }
        )
        if (res.status===201 || res.status===200 || res.status===204 ) {
          setShowModal(false);
          formik.resetForm();
            alertService.success('Proveedor editado correctamente.')
      }else{
           res.text().then(text => {
            
              alertService.error(text)
               
        setShowModal(false);
        formik.resetForm();})
      }



        
      }
      catch(error){
       
       console.log(error)
      }
     
    
    }
    else if (state.id === '' && !state.delete) {
      const providerContactsToString=formik.values.providerContacts.map((contact)=>{
        contact.documentNumber= contact.documentNumber.toString()
        contact.phoneNumber=contact.phoneNumber.toString()
        if(contact.documentType==="Cédula Ciudadania"){
          contact.documentType=0
        }
      
        if(contact.documentType==="Cédula Extranjeria"){
          contact.documentType=1
        }
        if(contact.documentType==="Pasaporte"){
          contact.documentType=2
        }
        return contact
      })
    
      try{
        const res = await fetch(
          `${BASE_URL_PROVIDERS_SERVICE}/api/Provider`,
          {
            body: JSON.stringify({
              nameCompany: formik.values.nameCompany,
              nit: formik.values.nit.toString(),
              rut: formik.values.rut,
              chamberOfCommerce: formik.values.chamberOfCommerce,
              address: formik.values.address,
              email: formik.values.email,
              productOrService: formik.values.productOrService,
              providerContacts:providerContactsToString,
            }),
            headers: {
              'accept': '*/*',
              'Content-Type': 'application/json-patch+json',
              Authorization: token
            },
            method: 'POST'
          }
        )
        if (res.status===201 || res.status===200 || res.status===204 ) {
          setShowModal(false);
          formik.resetForm();
          alertService.success('Proveedor creado correctamente.')
      
      }else{
           res.text().then(text => {
           
              alertService.error(text)
              setShowModal(false);
              formik.resetForm();})
      }
       
      }catch(error){
        console.log(error)
      }
     
    }
    else {
      const res = await fetch(
        `${BASE_URL_PROVIDERS_SERVICE}/api/Provider/${state.id}`,
        {
          headers: {
            'accept': '*/*',
            'Content-Type': 'application/json-patch+json',
          },
          Authorization: token,
          method: 'DELETE'
        }
      )
      if (res.status===201 || res.status===200 || res.status===204 ) {
        setShowModal(false);
        formik.resetForm();
          alertService.success('Proveedor eliminado correctamente.')
          
    }else{
         res.text().then(text => {
          
            alertService.error(text)
             
      setShowModal(false);
      formik.resetForm();})
    }
    }
    refetch()
  }

  const onClose = () => {
    dispatch({ type: 'close' });
    setShowModal(false);
    formik.resetForm();
    refetch()
  }
  const checkFieldValidation = (value, touched) => {
    if (touched && value) {
      return true;
    } else {
      return false;
    }
  }
  let modalComponent;
  const modalClasses = "w-4/5	 h-full";
  
  const modalItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      formItems: [
        {
          name: "nameCompany",
          type: "text",
          order: 1,
          labelText: "Nombre de la compañía",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: " w-full ",
          minLength: 2,
          maxLength: 30,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.nameCompany },
          error: { value: checkFieldValidation(formik.errors.nameCompany, formik.touched.nameCompany) },
          value: { value: formik.values.nameCompany },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
        {
          name: "nit",
          type: "number",
          order: 2,
          labelText: "Nit",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: " w-full ",
          minLength: 2,
          maxLength: 20,
          min:2,
          max:20,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.nit },
          error: { value: checkFieldValidation(formik.errors.nit, formik.touched.nit) },
          value: { value: formik.values.nit },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
        
        {
          name: "address",
          type: "text",
          order: 5,
          labelText: "Dirección",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: " w-full ",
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
          name: "email",
          type: "text",
          order: 5,
          labelText: "Email",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "noCapitalize mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: " w-full noCapitalize ",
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
          name: "productOrService",
          type: "text",
          order: 5,
          labelText: "Producto o servicio",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: " w-full ",
          minLength: 2,
          maxLength: 30,
          required: true,
          readOnly: false,
          onlyLetters:true,
          helperText: { value: formik.errors.productOrService },
          error: { value: checkFieldValidation(formik.errors.productOrService, formik.touched.productOrService) },
          value: { value: formik.values.productOrService },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
       
       
       
      ],
      className: "w-full",
      order: 2
    },
   
  ];
const stepTwoItems=[
  {
    name: "createCategoryForm",
    type: "horizontalForm",
    formItems: [
      {
        name: "providerContacts[0].firstName",
        type: "text",
        order: 1,
        labelText: "Nombres",
        controlClasses: "w-full",
        labelClassName: "inline w-full",
        inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
        inputClassName: " w-full ",
        minLength: 2,
          maxLength: 30,
        required: true,
        readOnly: readOnly,
        onlyLetters:true,
        helperText: { value: formik.errors },
        error: { value: checkFieldValidation(formik.errors.firstName, formik.touched.firstName) },
        value: { value: formik.values.providerContacts[0].firstName},
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
      },
      {
        name: "providerContacts[0].lastName",
        type: "text",
        order: 2,
        labelText: "Apellidos",
        controlClasses: "w-full",
        labelClassName: "inline w-full",
        inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
        inputClassName: "w-full ",
        minLength: 2,
        maxLength: 30,
        required: true,
        readOnly: readOnly,
        onlyLetters:true,
        helperText: { value: formik.errors.lastName },
        error: { value: checkFieldValidation(formik.errors.lastName, formik.touched.lastName) },
        value: { value: formik.values.providerContacts[0].lastName},
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
      },
      {
        name: "providerContacts[0].documentType",
        type: "select",
        order: 3,
        labelText: "Tipo de Documento",
        controlClasses: "w-full",
        labelClassName: "inline w-full",
        inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
        inputClassName: " w-full ",
        minLength: 2,
        maxLength: 10,
        required: true,
        readOnly: readOnly,
        helperText: { value: formik.errors.documentType },
        error: { value: checkFieldValidation(formik.errors.documentType, formik.touched.documentType) },
        options: documentTypes,
        value:  formik.values.providerContacts[0].documentType,
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
      },
      {
        name: "providerContacts[0].documentNumber",
        type: "text",
        order: 4,
        labelText: "Número de Identificación",
        controlClasses: "w-full",
        labelClassName: "inline w-full",
        inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
        inputClassName: " w-full ",
        minLength: 2,
        maxLength: 30,
        required: true,
        readOnly: readOnly,
        helperText: { value: formik.errors.documentNumber },
        error: { value: checkFieldValidation(formik.errors.documentNumber, formik.touched.documentNumber) },
        value: { value: formik.values.providerContacts[0].documentNumber },
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
      },
      {
        name: "providerContacts[0].email",
        type: "text",
        order: 5,
        labelText: "Email",
        controlClasses: "w-full",
        labelClassName: "inline w-full",
        inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
        inputClassName: " w-full ",
        minLength: 2,
        maxLength: 30,
        required: true,
        readOnly: readOnly,
        helperText: { value: formik.errors.email },
        error: { value: checkFieldValidation(formik.errors.email, formik.touched.email) },
        value: { value: formik.values.providerContacts[0].email },
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
      },
 
      {
        name: "providerContacts[0].phoneNumber",
        type: "number",
        order: 6,
        labelText: "Número de Contacto",
        controlClasses: "w-full",
        labelClassName: "inline w-full",
        inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
        inputClassName: " w-full ",
        minLength: 2,
        maxLength: 10,
        required: true,
        readOnly: readOnly,
        format: "",
        helperText: { value: formik.errors.phoneNumber },
        error: { value: checkFieldValidation(formik.errors.phoneNumber, formik.touched.phoneNumber) },
        value: { value: formik.values.providerContacts[0].phoneNumber },
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
      },
     
     
     
    ],
    className: "w-full",
    order: 2
  },
  {
    name: "description",
    type: "paragraph",
    value: contactValue,
    order: 1,
  }
];
  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de eliminar al Proveedor ${state.nameCompany}?`,
      order: 1,
    }
  ]
  const handleClean = () => {
    //setIngredientsSelected([])
    //setSalesPrice(0)
}



const checkForm=()=>{

  if((!formik.values.nameCompany || formik.values.nameCompany==='')|| (!formik.values.email || isValidEmail(formik.values.email)===false || formik.values.email==='') || (!formik.values.providerContacts[0].email || isValidEmail(formik.values.providerContacts[0].email)===false || formik.values.providerContacts[0].email==='') || (!formik.values.nit || formik.values.nit==='') || (!formik.values.address || formik.values.address==='') || (!formik.values.productOrService || formik.values.productOrService==='') || (!formik.values.providerContacts[0]?.firstName ||formik.values.providerContacts[0]?.firstName==="") || (!formik.values.providerContacts[0]?.documentType ||formik.values.providerContacts[0]?.documentType==="Selecciona una opción")|| (!formik.values.providerContacts[0]?.documentNumber ||formik.values.providerContacts[0]?.documentNumber==="") || (!formik.values.nit || formik.values.nit==='') || (!formik.values.address || formik.values.address==='') || (!formik.values.productOrService || formik.values.productOrService==='') || (!formik.values.providerContacts[0]?.firstName ||formik.values.providerContacts[0]?.firstName==="") || (!formik.values.providerContacts[0]?.documentType ||formik.values.providerContacts[0]?.documentType==="Seleccione una Opción")|| (!formik.values.providerContacts[0]?.phoneNumber ||formik.values.providerContacts[0]?.phoneNumber==="") ){
      return false
  }else{
   
      return true
  }
}
  if (!state.delete && !state.showContact) {
    
    modalComponent = (
      <Modal
          show={showModal}
          onClose={onClose}
          children={
              <Container
                  containerClassName="w-full mt-4 flex flex-col	items-end	"
                  items={[
                      {
                          type: "stepper",
                          steps: ["Datos del Proveedor", "Datos del contacto del Proveedor"],
                          step1: { items: modalItems },
                          step2: { items: stepTwoItems },
                          error:
                              formik.errors.name ||
                                  formik.errors.salesPrice ||
                                  formik.errors.description
                                  ? true
                                  : false,
                                  customFunctionInBack: handleClean
                        
                      },
                  ]}>
              </Container>
          }
          title={modalTitle}
          icon={modalIcon}
          background={modalIconBackground}
          containerClasses={modalContainerClasses}
          onSubmit={submitCategory}
          acceptIsActive={checkForm()} ></Modal>
  );
  { /* modalComponent = <Modal show={showModal}
      onClose={onClose}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalItems}>
        </Container>}
      title={modalTitle}
      icon={modalIcon}
      background={modalIconBackground}
      onSubmit={submitCategory}></Modal>*/}
  }else if(state.showContact){
    modalComponent = (
      <Modal
          show={showModal}
          onClose={onClose}
          children={
              <Container
                  containerClassName="w-full mt-4 flex flex-col	items-end	"
                  items={
                      
                          stepTwoItems
                         }>
              </Container>
          }
          title={modalTitle}
          icon={modalIcon}
          background={modalIconBackground}
          containerClasses={modalContainerClasses}
          onSubmit={submitCategory} 
          acceptIsActive={true}></Modal>
  );
  }
  else {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalDeleteItems}>
        </Container>}
      title={modalTitle}
      icon={modalDeleteIcon}
      background={modalIconDeleteBackground}
      onSubmit={submitCategory}
      acceptIsActive={true}></Modal>
  }

  return (
    <>
      <Head>
        <title>{companyName}-{providerTitle}</title>
      </Head>
    <LayoutMain>
    <div className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
      //className=" container mx-auto h-full overflow-y-auto pb-12"
      >
            <Container
              items={[
                  {
                    type: "masterView",
                    title:title,
                    items:companies, 
                    headers:headers, 
                    pageSize:pageSize,
                    rowsPerPageOptions:rowsPerPageOptions, 
                    checkboxSelection:checkboxSelection,
                    disableSelectionOnClick:disableSelectionOnClick,
                    density:density,
                    handleAdd : handleAdd,
                    handleDelete:handleDelete,
                    handleEdit:handleEdit,
                    showContacts:showContacts,
                    isLoading:isLoading,
                    showMobileSlider:true,
                    showSearcher:true,
                    showDataGrid:true,
                  },        
              ]}
            />

            </div>
     
      {modalComponent} 
      <Footer></Footer> 
      </LayoutMain>
    </>
  )
}

export default Providers

