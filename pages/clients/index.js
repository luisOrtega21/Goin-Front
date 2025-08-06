import React, { useState, useEffect, useReducer, useRef } from 'react';

import Footer from "../../components/Footer/Footer";
import EditIcon from '@material-ui/icons/Edit';
import Modal from '../../components/Modals/Modal';
import Container from '../../components/Containers/Container';

import AssignmentIndIcon from '@material-ui/icons/AssignmentInd';
import WarningIcon from '@material-ui/icons/Warning';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import { useFormik } from 'formik';
import { alertService } from '../../service/AlertService';
import LayoutMain from '../../components/layouts/LayoutMain'
import { companyName, clientsTitle, BASE_URL_CLIENTS_SERVICE } from '../../config/variables'
import Head from 'next/head'
import { capitalize } from '../../utils/commonFunctions';
import { useCookie } from '../../hooks/useStorage';

import useUser from '../../hooks/useUser';
import useMediaQuery from '../../hooks/useMediaQuery';
import { useQuery } from 'react-query';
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

export default function Clients() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [modalTitle, setModalTitle] = useState('');
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
 
  const isMd = useMediaQuery(' (max-width: 768px)');
  const { isAdmin } =useUser()
  const [token] = useCookie({key: 'goin-token'})
  const [headers, setHeaders] = useState([
    {
      field: 'firstName', headerName: 'Nombres', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Nombres'}
        </strong>
      ),
      headerAlign: 'center',
      align:'center',
      flex: 0.80
    },
    {
      field: 'lastName', headerName: 'Apellidos', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Apellidos'}
        </strong>
      ),
      headerAlign: 'center',
      align:'center',
      
      flex: 0.80
    },
    {
      field: 'documentNumber', headerName: 'Identificación', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Identificación'}
        </strong>
      ),
      headerAlign: 'center',
      align:'center',
      flex: 1
    },
    {
      field: 'phoneNumber', headerName: 'Célular', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Celular'}
        </strong>
      ),
      headerAlign: 'center',
      align:'center',
      flex: 0.70
    },
    {
      field: 'birthDate', headerName: 'Fecha Nacimiento', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Fecha Nacimiento'}
        </strong>
      ),
      flex: 1.2,
      headerAlign: 'center',
      align: 'center',
      type: 'date',
      valueFormatter: (params) => {
        const valueFormatted = new Date(params.value);
        return new Intl.DateTimeFormat('es-CO').format(valueFormatted);
      }
    },
    {
      field: 'address', headerName: 'Dirección', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Dirección'}
        </strong>
      ),
      headerAlign: 'center',
      align:'center',
      flex: 0.80
    },
    {
      field: 'actions', headerName: '', headerClassName: 'hideColumn', editable: false, disableClickEventBubbling: true, sortable: false,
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
            <EditIcon className={"text-green-800 mr-4"} onClick={() => handleEdit(params)} />
            {!isAdmin ? null : <DeleteOutlineOutlinedIcon className={"text-red-400"} onClick={() => handleDelete(params)} />}
          </div>
        );
      }
    }
  ]);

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

     
      return errors;
    },
    onSubmit: (values) => {
      submitClient();
    },
  })

  const title = "Clientes";
  const disableSelectionOnClick = true;
  const pageSize = 3;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  const modalIcon = <AssignmentIndIcon style={{ color: 'white', fontSize: 25 }} ></AssignmentIndIcon>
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

const {data:result,isLoading,refetch}=useQuery("clients", async () => {
  const res = await fetch(`${BASE_URL_CLIENTS_SERVICE}/api/Client`, {
      headers: { Authorization: token }
  })
  return await res.json()
})

  useEffect(() => {
   

    if(result){
      const dataToUpperCase = result.map((item) => (
        {
          id: item.id,
          firstName: capitalize(item.firstName),
          lastName: capitalize(item.lastName),
          address: capitalize(item.address),
          documentNumber: item.documentNumber,
          documentType: item.documentType,
          neighborhood: item.neighborhood,
          phoneNumber: item.phoneNumber,
          birthDate: item.birthDate,
          email: item.email,


        }
      ))
      setItems(dataToUpperCase);
     }
        

    //if (!showModal) {
      
     
     
           
     
         //refetch()
        
    //}
    setHeaders([
      {
        field: 'firstName', headerName: 'Nombres', editable: false,
        renderHeader: (params) => (
          <strong>
            {'Nombres'}
          </strong>
        ),
        headerAlign: 'center',
        align:'center',
        flex: 0.80
      },
      {
        field: 'lastName', headerName: 'Apellidos', editable: false,
        renderHeader: (params) => (
          <strong>
            {'Apellidos'}
          </strong>
        ),
        headerAlign: 'center',
      align:'center',
        flex: 0.80
      },
      {
        field: 'documentNumber', headerName: 'Identificación', editable: false,
        renderHeader: (params) => (
          <strong>
            {'Identificación'}
          </strong>
        ),
        headerAlign: 'center',
        align:'center',
        flex: 1
      },
      {
        field: 'phoneNumber', headerName: 'Célular', editable: false,
        renderHeader: (params) => (
          <strong>
            {'Celular'}
          </strong>
        ),
        headerAlign: 'center',
        align:'center',
        flex: 0.70
      },
      {
        field: 'birthDate', headerName: 'Fecha Nacimiento', editable: false,
        renderHeader: (params) => (
          <strong>
            {'Fecha Nacimiento'}
          </strong>
        ),
        flex: 1.2,
        headerAlign: 'center',
        align: 'center',
        type: 'date',
        valueFormatter: (params) => {
          const valueFormatted = new Date(params.value);
          return new Intl.DateTimeFormat('es-CO').format(valueFormatted);
        }
      },
      {
        field: 'address', headerName: 'Dirección', editable: false,
        renderHeader: (params) => (
          <strong>
            {'Dirección'}
          </strong>
        ),
        headerAlign: 'center',
        align:'center',
        flex: 0.80
      },
      {
        field: 'actions', headerName: '', headerClassName: 'hideColumn', editable: false, disableClickEventBubbling: true, sortable: false,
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
              <EditIcon className={"text-green-800 mr-4"} onClick={() => handleEdit(params)} />
              {!isAdmin ? null : <DeleteOutlineOutlinedIcon className={"text-red-400"} onClick={() => handleDelete(params)} />}
            </div>
          );
        }
      }
    ])

  }, [showModal,result,refetch])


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

    setModalTitle("Editar Cliente");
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

    setModalTitle("Eliminar Cliente");
    dispatch({ type: 'delete', payload: payload })
    setShowModal(true);
  }

  const handleAdd = () => {
    dispatch({ type: 'add' })
    setModalTitle('Agregar Cliente');
    setShowModal(true);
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

  const submitClient = async () => {
    const today = new Date();

    if (state.add) {
     
   
      try{
        const res = await fetch(
          `${BASE_URL_CLIENTS_SERVICE}/api/Client`,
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
            method: 'POST'
          }
        )
       
  
    
        if (res.status===201 || res.status===200 || res.status===204 ) {
          setShowModal(false);
         
          alertService.success(`Cliente ${formik.values.firstName} creado correctamente.`);
          formik.resetForm()
      }else{
           res.text().then(text => {
            
              alertService.error(text)
              formik.resetForm()
      setShowModal(false);})
      }
      }catch(error){
        console.log(error)
       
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
        if (res.status===201 || res.status===200 || res.status===204 ) {
          setShowModal(false);
  alertService.success(`Cliente ${formik.values.firstName} ${formik.values.lastName} eliminado correctamente`);
          formik.resetForm()
      }else{
           res.text().then(text => {
            
              alertService.error(text)
              setShowModal(false);
        
        formik.resetForm()})
      }

       
      }catch(error){
       console.log(error)
      }
      
    } else {
      try{
        const res = await fetch(
          `${BASE_URL_CLIENTS_SERVICE}/api/Client/${state.id}`,
          {
            body: JSON.stringify({
              id:state.id,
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
        
        if (res.status===201 || res.status===200 || res.status===204 ) {
          setShowModal(false);
          alertService.success(`Cliente ${formik.values.firstName} editado correctamente.`);
          formik.resetForm()
      }else{
           res.text().then(text => {
            
              alertService.error(text)
              setShowModal(false);
        
        formik.resetForm()})
      }
       

      }
      catch(error){
      console.log(error)
       
      }
     
     

    }
    refetch()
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
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full noCapitalize",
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
          type: "number",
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

  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de eliminar cliente ${state.firstName} ${state.lastName}?`,
      order: 1,
    }
  ]
  const checkForm=()=>{
   
    if(  (!formik.values.documentNumber || formik.values.documentNumber==='') || (!formik.values.firstName ||formik.values.firstName==="") || (!formik.values.documentType ||formik.values.documentType===-1 ||formik.values.documentType==="Seleccione una Opción") || (!formik.values.email ||formik.values.email==='' || isValidEmail(formik.values.email)===false ) || (!formik.values.lastName ||formik.values.lastName==='') || (formik.values.birthDate.toString()==='Invalid Date'||formik.values.birthDate>todayEighteenYearsAgo)){
        return false
    }else{
     
        return true
    }
  }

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
      onSubmit={submitClient}
      acceptIsActive={checkForm()}></Modal>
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
      onSubmit={submitClient}
      acceptIsActive={true}
      ></Modal>
  }

  return (
    <>
      <Head>
        <title>{companyName}-{clientsTitle}</title>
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
                    items:items,
                    headers:isMd?[
                      {
                        field: 'firstName', headerName: 'Nombres', editable: false,
                        renderHeader: (params) => (
                          <strong>
                            {'Nombres'}
                          </strong>
                        ),
                        renderCell:(params)=>{
                          return params.row?.firstName + ' ' + params.row?.lastName
                        },
                        headerAlign: 'center',
                        flex: 0.80
                      },
                      
                      {
                        field: 'documentNumber', headerName: 'Identificación', editable: false,
                        renderHeader: (params) => (
                          <strong>
                            {'Identificación'}
                          </strong>
                        ),
                        headerAlign: 'center',
                        flex: 1
                      },
                      {
                        field: 'phoneNumber', headerName: 'Célular', editable: false,
                        renderHeader: (params) => (
                          <strong>
                            {'Celular'}
                          </strong>
                        ),
                        headerAlign: 'center',
                        flex: 0.70
                      },
                      {
                        field: 'birthDate', headerName: 'Fecha Nacimiento', editable: false,
                        renderHeader: (params) => (
                          <strong>
                            {'Nacimiento'}
                          </strong>
                        ),
                        flex: 0.80,
                        sortable:false,
                        headerAlign: 'center',
                        align: 'center',
                        type: 'date',
                        valueFormatter: (params) => {
                          const valueFormatted = new Date(params.value);
                          return new Intl.DateTimeFormat('es-CO').format(valueFormatted);
                        }
                      },
                      {
                        field: 'address', headerName: 'Dirección', editable: false,
                        renderHeader: (params) => (
                          <strong>
                            {'Dirección'}
                          </strong>
                        ),
                        headerAlign: 'center',
                        flex: 0.80
                      },
                      {
                        field: 'actions', headerName: '', headerClassName: 'hideColumn', editable: false, disableClickEventBubbling: true, sortable: false,
                        renderHeader: (params) => (
                          <strong> {'Acciones'}</strong>
                        ),
                        headerAlign: 'center',
                        flex: 0.50,
                        disableColumnMenu: true,
                        renderCell: (params) => {
                          return (
                            <div className="d-flex justify-content-between align-items-center" className={"cursor-pointer"}>
                              <EditIcon className={"text-green-800 mr-4"} onClick={() => handleEdit(params)} />
                              {!isAdmin ? null : <DeleteOutlineOutlinedIcon className={"text-red-400"} onClick={() => handleDelete(params)} />}
                            </div>
                          );
                        }
                      }
                    ]:headers,
                    pageSize:pageSize,
                    rowsPerPageOptions:rowsPerPageOptions,
                    checkboxSelection:checkboxSelection,
                    disableSelectionOnClick:disableSelectionOnClick,
                    density:density,
                    handleAdd:handleAdd,
                    handleEdit:handleEdit,
                    handleDelete:handleDelete,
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

