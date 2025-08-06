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
import { companyName, usersTitle, BASE_URL_CLIENTS_SERVICE, BASE_URL_AUTH_SERVICE } from '../../config/variables'
import Head from 'next/head'
import { capitalize } from 'lodash';
import { useCookie } from '../../hooks/useStorage';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { isValidEmail, parseCookie } from '../../utils/commonFunctions';
import useUser from '../../hooks/useUser';
import { useQuery } from 'react-query';

const initialState = {
  id: '',
  userName: '',
  usersRoles:[],
  phoneNumber: '',
  password:'',
  email: '',
  isActive:true,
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

export default function Users() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [modalTitle, setModalTitle] = useState('');
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
 const [roles,setRoles]=useState([])
  const {isAdmin}=useUser()
  const [token] = useCookie({key: 'goin-token'})
  const [headers, setHeaders] = useState([
    {
      field: 'userName', headerName: 'Usuario', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Usuario'}
        </strong>
      ),
      headerAlign: "center",
      align: 'center',
      flex: 0.80
    },
    {
      field: 'email', headerName: 'email', editable: false,
      renderHeader: (params) => (
        <strong>
          {'email'}
        </strong>
      ),
      headerAlign: "center",
      align: 'center',
      flex: 0.80
    },
    {
      field: 'phoneNumber', headerName: 'phoneNumber', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Telefono'}
        </strong>
      ),
      headerAlign: "center",
      align: 'center',
      flex: 1
    },
    {
        field: 'role', headerName: 'role', editable: false,
        renderHeader: (params) => (
          <strong>
            {'Rol'}
          </strong>
        ),
        headerAlign: "center",
      align: 'center',
        flex: 1
      },
      {
        field: "isActive",
        headerName: "isActive",
        editable: false,
        renderHeader: (params) => <strong>{"Estado"}</strong>,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        
        valueFormatter: (params) =>params.row?.activeState?'Activa':'Inactiva',
        headerAlign: "center",
        align:'center',
        flex: 0.80,
        type: "number",
      },
    {
      field: 'actions', headerName: '', headerClassName: 'hideColumn', editable: false, disableClickEventBubbling: true, sortable: false,
      renderHeader: (params) => (
        <strong> {'Acciones'}</strong>
      ),
      headerAlign: "center",
      align: 'center',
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


  function validatePassword(pw) {

    return /[A-Z]/       .test(pw) &&
           /[a-z]/       .test(pw) &&
           /[0-9]/       .test(pw) &&
           /[^A-Za-z0-9]/.test(pw) &&
           pw.length > 4;

}


  const formik = useFormik({
    initialValues: {
      userName: state.userName,
    
      usersRoles: state.usersRoles,
 
      email: state.email,
     
      phoneNumber: state.phoneNumber,
    
    
      password:state.password,
      isActive:state.isActive
    },
    enableReinitialize: true,
    validate: (values) => {
      const today = new Date();
      const errors = {}
      if (!values.userName) {
        errors.firstName = 'Este campo es requerido';
      }

      if (!values.email) {
        errors.lastName = 'Este campo es requerido';
      }
      if (!values.password) {
        errors.password = 'Este campo es requerido';
      }
  
      if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*(\W|_)).{5,}$/.test(values.password)){
        
        errors.password = 'La contraseña debe incluir una letra mayúscula,una minúscula , un símbolo  y números';
     }

      if (values.usersRoles < 0) {
        errors.documentType = 'Seleccione una opción valida';
      }

      if (!values.documentNumber) {
        errors.documentNumber = 'Este campo es requerido';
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

  const title = "Usuarios";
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
    { id: 0, name: "Mesero" },
    { id: 1, name: "Cajero" },
    { id: 2, name: "Administrador" },
   
  ]
  const {data:usersData,isLoading,refetch:refetchGetUsers} =useQuery("getUsers", async () => {
    const res = await fetch(`${BASE_URL_CLIENTS_SERVICE}/api/Identity/Users`, {
        headers: { Authorization: token }
    })
    return await res.json()
  })
  
  const {data:getRoles,refetch:refetchGetRoles} =useQuery("getRoles", async () => {
    const res = await fetch(`${BASE_URL_CLIENTS_SERVICE}/api/Identity/Roles`, {
        headers: { Authorization: token }
    })
    return await res.json()
  })
  useEffect(() => {
  
    if (usersData && getRoles) {
     
            const dataToUpperCase = usersData.map((item) => (
              {
                id: item.id,
                
                userName: capitalize(item.userName),
              
            
            
                phoneNumber: item.phoneNumber,
              
                email: item.email,
                usersRoles:item.usersRoles.length>0?item.usersRoles.map((rol)=>rol.role.id):[],
                rolesToList:item.usersRoles.length>0?item.usersRoles.map((rol)=>rol.role.name):[],
                isActive:item.isActive

              }
            ))
            const rolesFormatted=getRoles.map((rol)=>{
              if(rol.name==='Administrator'){
                rol.name='Administrador'
                return rol
              }
              if(rol.name==='Cashier'){
                rol.name='Cajero'
                return rol
              }
              if(rol.name==='Waiter'){
                rol.name='Mesero'
                return rol
              }
            })
  
          setItems(dataToUpperCase)
          setRoles(rolesFormatted)
        
        
    }
    setHeaders([
        {
          field: 'userName', headerName: 'Usuario', editable: false,
          renderHeader: (params) => (
            <strong>
              {'Usuario'}
            </strong>
          ),
          cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
          headerAlign: "center",
          align: 'center',
          flex: 0.80,
         
        },
        {
          field: 'email', headerName: 'email', editable: false,
          renderHeader: (params) => (
            <strong>
              {'Email'}
            </strong>
          ),
          cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
          headerAlign: "center",
          align: 'center',
          flex: 0.80
        },
        {
          field: 'phoneNumber', headerName: 'phoneNumber', editable: false,
          renderHeader: (params) => (
            <strong>
              {'Teléfono'}
            </strong>
          ),
          cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
          headerAlign: "center",
          align: 'center',
          flex: 1
        },
        {
            field: 'usersRoles', headerName: 'roles', editable: false,
            renderHeader: (params) => (
              <strong>
                {'Roles'}
              </strong>
            ),
            headerAlign: "center",
            align: 'center',
            flex: 0.5,
            cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
            renderCell: (params) => {
              let rolesInSpanish=params.row.rolesToList?.map((roles)=>{
               
                if(roles==='Administrator'){
                  return 'Administrador'
                }
                if(roles==='Waiter'){
                  return 'Mesero'
                }
                if(roles==='Cashier'){
                  return 'Cajero'
                }
              })
              return (
               <p>{rolesInSpanish.length>0?rolesInSpanish.toString():'Sin roles.'}</p>
              );
            }
          },
        
          {
            field: "isActive",
            headerName: "isActive",
            editable: false,
            renderHeader: (params) => <strong>{"Estado"}</strong>,
            cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
            
            valueFormatter: (params) =>params.row?.isActive?'Activo':'Inactivo',
            headerAlign: "center",
            align:'center',
            flex: 0.80,
            type: "number",
          },
        {
          field: 'actions', headerName: '', headerClassName: 'hideColumn', editable: false, disableClickEventBubbling: true, sortable: false,
          renderHeader: (params) => (
            <strong> {'Acciones'}</strong>
          ),
          headerAlign: "center",
          align: 'center',
          flex: 0.50,
          disableColumnMenu: true,
          cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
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

  }, [usersData,getRoles,handleEdit])


  const findDocumentTypeById=(documentType)=>{
    const {id}=documentTypes.find((docType)=>docType.name===documentType)
    return id
  }
  const findDocumentTypeByName=(documentType)=>{
    const {name}=documentTypes.find((docType)=>docType.id===documentType)
    return name
  }
  const findRolId=(rolName)=>{
    
    let name
if(rolName[0]==='Administrator'){
  name='Administrador'
}

    
    const rol=roles.find((role)=>role?.name===name)
    
   if(rol!==undefined){
    return {rolId:rol.id}
   }
   
  }
  const findRolIdToCreate=(rolName)=>{
    let roles=[]
if(rolName.length>0){
  rolName.map((rol)=>{
    roles.push({roleId:rol})
  })
}
    
 return roles
    
  }
  const handleEdit = (params) => {
  
    const rowValues = (params.row)===undefined?params:params.row;
    const findRoles=findRolId(rowValues['usersRoles'])
   
    const payload = {
      id: rowValues['id'],
     
      userName: rowValues['userName'],
      
     usersRoles:rowValues['usersRoles'],
      //documentType: findDocumentTypeByName(rowValues['documentType']),
      phoneNumber: rowValues['phoneNumber'],
      email: rowValues['email'],
      isActive: rowValues['isActive'],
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
     
      userName: rowValues['userName'],
      
      isActive: rowValues['isActive'],
      //documentType: findDocumentTypeByName(rowValues['documentType']),
      phoneNumber: rowValues['phoneNumber'],
      email: rowValues['email'],
      usersRoles:rowValues['usersRoles'],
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
     
   
      
        const res = await fetch(
          `${BASE_URL_AUTH_SERVICE}/api/Identity/Register`,
          {
            body: JSON.stringify({
              userName: formik.values.userName,
              password: formik.values.password,
             
              email: formik.values.email,
          isActive:true,
              phoneNumber: formik.values.phoneNumber,
              //usersRoles:findRolIdToCreate(formik.values.usersRoles)
              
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
          alertService.success(`Usuario ${formik.values.userName} creado correctamente.`);
          formik.resetForm()
          refetchGetUsers()
          refetchGetRoles()
        }else{
          res.text().then(text => {
            setShowModal(false);
            alertService.error(text);
            formik.resetForm()})
            refetchGetUsers()
            refetchGetRoles()
        }
  
  
     

    } else if (state.delete) {
    
      
        const res = await fetch(
          `${BASE_URL_AUTH_SERVICE}/api/Identity`,
          {
            body: JSON.stringify({
              id:state.id,
              userName: formik.values.userName,
              password: formik.values.password,
             
              email: formik.values.email,
              isActive: false,
              phoneNumber: formik.values.phoneNumber,
              usersRoles:findRolIdToCreate(formik.values.usersRoles)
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
          alertService.success(`Usuario ${formik.values.userName} eliminado correctamente.`);
          formik.resetForm()
          refetchGetUsers()
          refetchGetRoles()
        }else{
          res.text().then(text => {
            setShowModal(false);
            alertService.error(text);
            formik.resetForm()})
        }
       
      
      
    } else {
      try{
        const res = await fetch(
          `${BASE_URL_AUTH_SERVICE}/api/Identity`,
          {
            body: JSON.stringify({
              id:state.id,
              userName: formik.values.userName,
              password: formik.values.password,
             
              email: formik.values.email,
              isActive: formik.values.isActive,
              phoneNumber: formik.values.phoneNumber,
              usersRoles:findRolIdToCreate(formik.values.usersRoles)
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
          alertService.success(`Usuario ${formik.values.userName} editado correctamente.`);
          formik.resetForm()
          refetchGetUsers()
          refetchGetRoles()
        }else{
          throw new Error('error')
        }

      }
      catch(error){
      
        setShowModal(false);
        alertService.error(`Usuario ${formik.values.userName} no se ha podido editar correctamente.`);
        formik.resetForm()
      }
     
     

    }
  }

  const handleDateChange = (value) => {
    formik.setFieldValue("birthDate", value);
  }

  let modalComponent;
  

  const modalItems =state.add? [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      formItems: [
        {
          name: "userName",
          type: "text",
          order: 1,
          labelText: "Nombre de usuario",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: "rounded w-full ",
          minLength: 2,
          maxLength: 30,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.userName },
          error: { value: checkFieldValidation(formik.errors.userName, formik.touched.userName) },
          value: { value: formik.values.userName },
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
          name: "phoneNumber",
          type: "number",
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
        {
          name: "isActive",
          type: "checkBox",
          labelText: "Usuario activo:",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "ml-5 mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
          inputClassName: "w-full",
          controlClasses: 'w-full md:w-8/12',
          required: true,
          readOnly: false,
          value: formik.values.isActive,
          helperText: {value: formik.errors.isActive},
          error:{value: checkFieldValidation(formik.errors.isActive, formik.touched.isActive)},
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        }, 
       
      ],
      className: "w-full",
      order: 2
    },

  ]:[
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      formItems: [
        {
          name: "userName",
          type: "text",
          order: 1,
          labelText: "Nombre de usuario",
          controlClasses: "w-full",
          labelClassName: "inline w-full",
          inputContainerClassName: "mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full ",
          inputClassName: "rounded w-full ",
          minLength: 2,
          maxLength: 30,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.userName },
          error: { value: checkFieldValidation(formik.errors.userName, formik.touched.userName) },
          value: { value: formik.values.userName },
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
          name: "usersRoles",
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
          helperText: { value: formik.errors.usersRoles },
          error: { value: checkFieldValidation(formik.errors.usersRoles, formik.touched.usersRoles) },
          options: roles,
          value: formik.values.usersRoles,
          onChange: formik.handleChange ,
          onBlur: { value: formik.handleBlur },
          handleId: true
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
        {
          name: "isActive",
          type: "checkBox",
          labelText: "Usuario activo:",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "ml-5 mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
          inputClassName: "w-full",
          controlClasses: 'w-full md:w-8/12',
          required: true,
          readOnly: false,
          value: formik.values.isActive,
          helperText: {value: formik.errors.isActive},
          error:{value: checkFieldValidation(formik.errors.isActive, formik.touched.isActive)},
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
      value: `¿Estas seguro de eliminar al usuario ${state.userName} ?`,
      order: 1,
    }
  ]
  const checkFormAdd=()=>{
 
    if((!formik.values.userName || formik.values.userName==='') || (!formik.values.email || formik.values.email==='' || isValidEmail(formik.values.email)===false ) || (!formik.values.phoneNumber || formik.values.phoneNumber==='' || !/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/.test(formik.values.phoneNumber))  ){
        return false
    }else{
     
        return true
    }
}

  const checkForm=()=>{
 
    if((!formik.values.userName || formik.values.userName==='') || (!formik.values.email || formik.values.email==='' || isValidEmail(formik.values.email)===false ) || (!formik.values.phoneNumber || formik.values.phoneNumber==='' || !/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/.test(formik.values.phoneNumber)) || (!formik.values.usersRoles || formik.values.usersRoles==='' || formik.values.usersRoles.length===0 || formik.values.usersRoles==="Seleccione una Opción")   ){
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
      acceptIsActive={state.add?checkFormAdd():checkForm()}></Modal>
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

