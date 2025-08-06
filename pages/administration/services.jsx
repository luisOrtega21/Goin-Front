import React, { useState, useEffect, useReducer, useRef } from 'react';
import MasterView from "../../components/MasterView/MasterView";
import Footer from "../../components/Footer/Footer";
import EditIcon from '@material-ui/icons/Edit';
import Modal from '../../components/Modals/Modal';
import Container from '../../components/Containers/Container';
import useClients from '../../repositories/useClients';
import LocalCafeRoundedIcon from '@material-ui/icons/LocalCafeRounded';
import WarningIcon from '@material-ui/icons/Warning';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import { useFormik } from 'formik';
import { alertService } from '../../service/AlertService';
import LayoutMain from '../../components/layouts/LayoutMain'
import { companyName, usersTitle,BASE_URL_ARCHING_SERVICE,BASE_URL_ORDERS_SERVICE, BASE_URL_CLIENTS_SERVICE, BASE_URL_AUTH_SERVICE,BASE_URL_INGREDIENTS_SERVICE, BASE_URL_PROVIDERS_SERVICE, BASE_URL_WIDGETS_SERVICE, BASE_URL_TABLES_SERVICE, BASE_URL_PURCHASES_SERVICE, BASE_URL_REMISSIONS_SERVICE,BASE_URL_BILLING_SERVICE } from '../../config/variables'
import Head from 'next/head'
import { capitalize } from 'lodash';
import { useCookie } from '../../hooks/useStorage';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { parseCookie } from '../../utils/commonFunctions';
import useUser from '../../hooks/useUser';
import SignalWifiStatusbar4BarIcon from '@mui/icons-material/SignalWifiStatusbar4Bar';

const initialState = {
  id: '',
  birthDate: new Date(),
  firstName: '',
  lastName: '',
  documentNumber: '',
  documentType: -1,
  phoneNumber: '',
  password:'',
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

export default function Services() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [modalTitle, setModalTitle] = useState('');
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
 const [loading,setLoading]=useState(true)
  const {isAdmin}=useUser()
  const [token] = useCookie({key: 'goin-token'})
  const [headers, setHeaders] = useState([
    {
      field: 'service', headerName: 'Servicio', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Servicio'}
        </strong>
      ),
      headerAlign: "center",
      align: 'center',
      flex: 0.80
    },
  
    {
      field: 'status', headerName: 'status', editable: false, headerClassName: "hideColumn",  disableColumnMenu: true,
      renderHeader: (params) => (
        <strong>
          {'Estado'}
        </strong>
      ),
      headerAlign: "center",
      align: 'center',
      flex: 1,
      
      renderCell: (params) => {
       
        return (
        <SignalWifiStatusbar4BarIcon></SignalWifiStatusbar4BarIcon>
        );
      }
    },
  
  ]);


  function validatePassword(pw) {

    return /[A-Z]/       .test(pw) &&
           /[a-z]/       .test(pw) &&
           /[0-9]/       .test(pw) &&
           /[^A-Za-z0-9]/.test(pw) &&
           pw.length > 4;

}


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
      neighborhood: state.neighborhood,
      password:state.password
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
      if (!values.password) {
        errors.password = 'Este campo es requerido';
      }
  
      if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*(\W|_)).{5,}$/.test(values.password)){
        
        errors.password = 'La contraseña debe incluir una letra mayúscula,una minúscula , un símbolo  y números';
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

  const title = "Servicios";
  const disableSelectionOnClick = true;
  const pageSize = 3;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  const modalIcon = <AccountCircleIcon style={{ color: 'white', fontSize: 25 }} ></AccountCircleIcon>
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"
  const modalContainerClasses = "w-4/5"
  const documentTypes = [
    { id: -1, name: "Seleccione una Opción" },
    { id: 0, name: "Cédula Ciudadania" },
    { id: 1, name: "Cédula Extranjeria" },
    { id: 2, name: "Pasaporte" },
  ]

const getEndpointName=(num)=>{
if(num===0){
    return 'Ingredientes'
}else if(num===1){
    return 'Productos'
}else if(num===2){
    return 'Promociones'
}
else if(num===3){
    return 'Clientes'
}
}
const fetchData=async ()=>{
    
  

   const ingredients=await fetch(`${BASE_URL_INGREDIENTS_SERVICE}/health`, { headers: { Authorization: token } }).then(res=>{ return {res,service:'Ingredientes',status:res.status}}).catch((err)=>{ return {err,service:'Ingredientes',status:400}})
   const products=await  fetch(`${BASE_URL_INGREDIENTS_SERVICE}/health`, { headers: { Authorization: token } }).then(res=>{ return {res,service:'Productos',status:res.status}}).catch((err)=>{ return {err,service:'Productos',status:400}})
  const promotions=await fetch(`${BASE_URL_INGREDIENTS_SERVICE}/health`, { headers: { Authorization: token } }).then(res=>{ return {res,service:'Promociones',status:res.status}}).catch((err)=>{ return {err,service:'Promociones',status:400}})
  const clients=await  fetch(`${BASE_URL_CLIENTS_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Clientes',status:res.status}}).catch((err)=>{ return {err,service:'Clientes',status:400}})
  const providers=await   fetch(`${BASE_URL_PROVIDERS_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Proveedores',status:res.status}}).catch((err)=>{ return {err,service:'Proveedores',status:400}})   
  const widgets=   await fetch(`${BASE_URL_WIDGETS_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Widgets',status:res.status}}).catch((err)=>{ return {err,service:'Widgets',status:400}})   
  const tables= await fetch(`${BASE_URL_TABLES_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Mesas',status:res.status}}).catch((err)=>{ return {err,service:'Mesas',status:400}})   
  const orders=await fetch(`${BASE_URL_ORDERS_SERVICE}/health`,{headers: { Authorization: token }}).then(res=>{ return {res,service:'Ordenes',status:res.status}}).catch((err)=>{ return {err,service:'Ordenes',status:400}})
  const purchases=await fetch(`${BASE_URL_PURCHASES_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Compras',status:res.status}}).catch((err)=>{ return {err,service:'Compras',status:400}})  
  const remissions=await fetch(`${BASE_URL_REMISSIONS_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Remisiones',status:res.status}}).catch((err)=>{ return {err,service:'Remisiones',status:400}})    
  const billing=await fetch(`${BASE_URL_BILLING_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Facturación',status:res.status}}).catch((err)=>{ return {err,service:'Facturación',status:400}})    
  const arching=await fetch (`${BASE_URL_ARCHING_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Arqueos',status:res.status}}).catch((err)=>{ return {err,service:'Arqueos',status:400}})    
  const employees=await fetch (`${BASE_URL_ARCHING_SERVICE}/health`, {headers: { Authorization: token }}).then(res=>{ return {res,service:'Empleados',status:res.status}}).catch((err)=>{ return {err,service:'Empleados',status:400}})    
  return [ingredients,products,promotions,clients,providers,widgets,tables,purchases,remissions,billing,arching,orders,employees]
}
  useEffect(() => {
  
    if (!showModal) {
        
      
        fetchData().then((res)=>{
            
            const services=res?.map((service,i)=>{
                return {service,id:i,name:service.service,status:service.status}
            })
          
            setItems(services)
            setLoading(false)
        })
       
    }
    setHeaders([
        {
          field: 'service', headerName: 'Servicio', editable: false,
          renderHeader: (params) => (
            <strong>
              {'Servicio'}
            </strong>
          ),
          headerAlign: "center",
          align: 'center',
          flex: 0.80,
          renderCell: (params) => {
           
             return (
             params.row?.service?.service
             );
           }
        },
      
        {
          field: 'status', headerName: 'status', editable: false,headerClassName: "hideColumn",  disableColumnMenu: true,
          renderHeader: (params) => (
            <strong>
              {'Estado'}
            </strong>
          ),
          headerAlign: "center",
          align: 'center',
          flex: 1,
          renderCell: (params) => {
           
             return (
             params.row?.service?.status===200?<div className='flex flex-row items-center justify-center'><p className='pr-2'>Funcionando</p><SignalWifiStatusbar4BarIcon style={{ color: "#008000" }}></SignalWifiStatusbar4BarIcon></div>:<div className='flex flex-row items-center justify-center'><p className='pr-2'>Error</p><SignalWifiStatusbar4BarIcon style={{ color: "#ff0000" }}></SignalWifiStatusbar4BarIcon></div>
             );
           }
        },
      
      ]);

  }, [showModal])


  const findDocumentTypeById=(documentType)=>{
    const {id}=documentTypes.find((docType)=>docType.name===documentType)
    return id
  }
  const findDocumentTypeByName=(documentType)=>{
    const {name}=documentTypes.find((docType)=>docType.id===documentType)
    return name
  }

  const handleEdit = (params) => {
    const rowValues = (params.row)===undefined?params:params.row;
    const payload = {
      id: rowValues['id'],
      birthDate: new Date(rowValues['birthDate']),
      firstName: rowValues['firstName'],
      lastName: rowValues['lastName'],
      documentNumber: rowValues['documentNumber'],
      documentType: findDocumentTypeByName(rowValues['documentType']),
      phoneNumber: rowValues['phoneNumber'],
      email: rowValues['email'],
      address: rowValues['address'],
      neighborhood: rowValues['neighborhood'],
      delete: false,
      add: false,
      edit: true
    }

    setModalTitle("Editar Usuario");
    dispatch({ type: 'edit', payload: payload })
    setShowModal(true);
  }

  const handleDelete = (params) => {
    const rowValues = (params.row)===undefined?params:params.row;
    const payload = {
      id: rowValues['id'],
      birthDate: new Date(rowValues['birthDate']),
      firstName: rowValues['firstName'],
      lastName: rowValues['lastName'],
      documentNumber: rowValues['documentNumber'],
      documentType: rowValues['documentType'],
      phoneNumber: rowValues['phoneNumber'],
      email: rowValues['email'],
      address: rowValues['address'],
      neighborhood: rowValues['neighborhood'],
      delete: true,
      add: false,
      edit: false
    }

    setModalTitle("Eliminar Usuario");
    dispatch({ type: 'delete', payload: payload })
    setShowModal(true);
  }

  const handleAdd = () => {
    dispatch({ type: 'add' })
    setModalTitle('Agregar Usuario');
    setShowModal(true);
  }

  const onClose = () => {
    dispatch({ type: 'close' });
    setShowModal(false);
    formik.resetForm();
  }

  const checkFieldValidation = (value, touched) => {
    if (touched && value) {
      return true;
    } else {
      return false;
    }
  }

  const submitClient = async () => {
    const today = new Date();

    if (state.add) {
     
   
      try{
        const res = await fetch(
          `${BASE_URL_AUTH_SERVICE}/api/Identity/Register`,
          {
            body: JSON.stringify({
              userName: formik.values.firstName,
              password: formik.values.password,
             
              email: formik.values.email,
            
              phoneNumber: formik.values.phoneNumber,
              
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
          setShowModal(false);
          alertService.success(`Usuario ${formik.values.firstName} creado correctamente.`);
          formik.resetForm()
        }
      }catch(error){
        setShowModal(false);
        alertService.error(`No se ha podido crear correctamente el Usuario.`);
        formik.resetForm()
      }
     

    } else if (state.delete) {
      try{
        const res = await fetch(
          `${BASE_URL_CLIENTS_SERVICE}/api/Client/${state.id}`,
          {
            headers: {
              'accept': '*/*',
              'Content-Type': 'application/json-patch+json',
              Authorization: token
            },
            method: 'DELETE'
          }
        )
       
if(res.status===204){
  setShowModal(false);
  alertService.success(`Usuario ${formik.values.firstName} eliminado correctamente`);
}
       
      }catch(error){
        setShowModal(false);
        alertService.error(`No se ha podido eliminar correctamente al Usuario.`);
      }
      
    } else {
      try{
        const res = await fetch(
          `${BASE_URL_CLIENTS_SERVICE}/api/Client/${state.id}`,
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
            }),
            headers: {
              'accept': '*/*',
              'Content-Type': 'application/json-patch+json',
              Authorization: token
            },
            method: 'PUT'
          }
        )
        const result=res.json()
        if (result.success) {
          setShowModal(false);
          alertService.success(`Usuario ${formik.values.firstName} editado correctamente.`);
          formik.resetForm()
        }else{
          throw new Error('error')
        }

      }
      catch(error){
      
        setShowModal(false);
        alertService.error(`Usuario ${formik.values.firstName} no se ha podido editar correctamente.`);
        formik.resetForm()
      }
     
     

    }
  }

  const handleDateChange = (value) => {
    formik.setFieldValue("birthDate", value);
  }

  let modalComponent;

  const modalItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      formItems: [
        {
          name: "firstName",
          type: "text",
          order: 1,
          labelText: "Nombre de usuario",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: "rounded w-full ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.firstName },
          error: { value: checkFieldValidation(formik.errors.firstName, formik.touched.firstName) },
          value: { value: formik.values.firstName },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
        {
            name: "email",
            type: "text",
            order: 5,
            labelText: "Email",
            controlClasses: "w-full noCapitalize",
            labelClassName: "inline w-full noCapitalize",
            inputContainerClassName: "noCapitalize mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full noCapitalize",
            inputClassName: " rounded w-full noCapitalize",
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
            name: "password",
            type: "text",
            order: 5,
            labelText: "Contraseña",
            controlClasses: "w-full",
            labelClassName: "inline w-full",
            inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
            inputClassName: " rounded w-full ",
            minLength: 2,
            maxLength: 30,
            required: true,
            readOnly: false,
            helperText: { value: formik.errors.password },
            error: { value: checkFieldValidation(formik.errors.password, formik.touched.password) },
            value: { value: formik.values.password },
            onChange: { value: formik.handleChange },
            onBlur: { value: formik.handleBlur },
          },
        {
          name: "documentType",
          type: "selectMultiple",
          order: 5,
          labelText: "Tipo de rol",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: " rounded w-full ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.documentType },
          error: { value: checkFieldValidation(formik.errors.documentType, formik.touched.documentType) },
          options: documentTypes,
          value: formik.values.documentType,
          onChange: formik.handleChange ,
          onBlur: { value: formik.handleBlur },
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
          maxLength: 10,
          required: true,
          readOnly: false,
          format: "",
          helperText: { value: formik.errors.phoneNumber },
          error: { value: checkFieldValidation(formik.errors.phoneNumber, formik.touched.phoneNumber) },
          value: { value: formik.values.phoneNumber },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
       
      ],
      className: "w-full",
      order: 2
    },
   
  ];

  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de eliminar al usuario ${state.firstName} ?`,
      order: 1,
    }
  ]

  if (!state.delete) {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      containerClasses={modalContainerClasses}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalItems}>
        </Container>}
      title={modalTitle}
      icon={modalIcon}
      background={modalIconBackground}
      onSubmit={submitClient}></Modal>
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
      onSubmit={submitClient}></Modal>
  }

  return (
    <>
      <Head>
        <title>{companyName}-{usersTitle}</title>
      </Head>
      <LayoutMain>
      <div //className=" container mx-auto h-full overflow-y-auto "
       className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
      >
            <Container
              items={[
                  {
                    type: "masterView",
                    title:title,
                    items:items,
                    headers:headers,
                    pageSize:pageSize,
                    rowsPerPageOptions:rowsPerPageOptions,
                    checkboxSelection:checkboxSelection,
                    disableSelectionOnClick:disableSelectionOnClick,
                    density:density,
                    //handleAdd:handleAdd,
                    handleEdit:handleEdit,
                    handleDelete:handleDelete,
                  isLoading:loading,
                    showMobileSlider:true,
                    showSearcher:false,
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

