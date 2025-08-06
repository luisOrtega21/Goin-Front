import React, { useState, useEffect, useReducer, useRef } from 'react';
import MasterView from "../../components/MasterView/MasterView";
import Footer from "../../components/Footer/Footer";
import EditIcon from '@material-ui/icons/Edit';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import Modal from '../../components/Modals/Modal.js';
import Container from '../../components/Containers/Container';
import CategoryRoundedIcon from '@material-ui/icons/CategoryRounded';
import WarningIcon from '@material-ui/icons/Warning';
import { alertService } from '../../service/AlertService';
import useCategories from '../../hooks/useCategories';
import LayoutMain from '../../components/layouts/LayoutMain';
import Head from 'next/head'
import { companyName , categoryTitle, BASE_URL_INGREDIENTS_SERVICE } from '../../config/variables';
import { Handyman } from '@mui/icons-material';
import { useCookie } from '../../hooks/useStorage';
import { parseCookie } from '../../utils/commonFunctions';
import useUser from "../../hooks/useUser";
import { useQuery } from 'react-query';

const initialState = { id: '', name: '', test: '', delete: false}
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
    case 'close':  
      return initialState;
    default:
        return state;
  } 
}

const Categories = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [formik] = useCategories(state);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  
  const {isAdmin}=useUser()
  const [error, setError] = useState('');
  const [token] = useCookie({ key: 'goin-token' })

  const {data:result,isLoading,refetch} =useQuery("productType", async () => {
    const res = await fetch(`${BASE_URL_INGREDIENTS_SERVICE}/api/ProductType`, {
        headers: { Authorization: token }
    })
    return await res.json()
  })

  useEffect(() => {

if(result){
  setCategories(result);
}

    
     
  }, [showModal,result,refetch])  

  const [headers, setHeaders] = useState([
    { field: 'name', headerName: 'Nombre', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Nombre'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.80
    },
    {field: 'Acciones', headerName: '', editable:false, disableClickEventBubbling: true, headerClassName: 'hideColumn', sortable: false, 
      renderHeader: (params) => (
        <strong> {'Acciones'}</strong>
      ),
      headerAlign: 'center',
      align:'center',
      flex: 0.20,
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

  const title = "Categorías";
  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  const modalIcon = <CategoryRoundedIcon style={{ color: 'white', fontSize: 25 }} ></CategoryRoundedIcon>
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"

  const handleAdd = () => {
    dispatch({ type: 'add' })
    setModalTitle('Agregar Categoría');
    setShowModal(true);
  }

  const handleEdit = (params) => {
    const rowValues = (params.row)===undefined?params:params.row;
    setModalTitle('Editar Categoría' +' ' + rowValues['name']);
    const payload = {
      id: rowValues['id'],
      name: rowValues['name']
    }
    dispatch({ type: 'edit', payload: payload })
    setShowModal(true);
  }

  const handleDelete = (params) => {
    const rowValues = (params.row)===undefined?params:params.row;
    setModalTitle('Eliminar Categoría');

    const payload = {
      id: rowValues['id'],
      name: rowValues['name'],
      delete: true
    }

    dispatch({ type: 'delete', payload: payload });
    setShowModal(true);
  }

  const submitCategory = async event => {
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
      const res = await fetch(
        `${BASE_URL_INGREDIENTS_SERVICE}/api/ProductType/${state.id}`,
        {
          body: JSON.stringify({
            name: formik.values.name,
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
        alertService.success('Categoría editada correctamente.')
      }else{
        res.text().then(text => {
                    
          alertService.error(text)
          setShowModal(false);
          formik.resetForm();})
      }
     
    }
    else if (state.id === '' && !state.delete) {
      try {
        const res = await fetch(
          `${BASE_URL_INGREDIENTS_SERVICE}/api/ProductType`,
          {
            body: JSON.stringify({
              name: formik.values.name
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
          alertService.success('Categoría creada correctamente.')
        }else{
          res.text().then(text => {
                      
            alertService.error(text)
            setShowModal(false);
            formik.resetForm();})
        }
      } catch (error) {
        console.log(error)
      }
      
    }
    else {
      const res = await fetch(
        `${BASE_URL_INGREDIENTS_SERVICE}/api/ProductType/${state.id}`,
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
        alertService.success('Categoría eliminada correctamente.')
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

  let modalComponent;
  const modalItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      formItems: [
        {
          name: "name",
          type: "text",
          order: 1,
          labelText: "Nombre",
          labelClassName: "inline w-4/12",
          inputContainerClassName: "mt-4",
          inputClassName: "w-full",
          minLength: 2,
          maxLength: 30,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.name },
          error: { value: (formik.errors.name !== undefined) ? true : false },
          value: { value: formik.values.name },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        }
      ],
      onSubmit: formik.handleSubmit,
      className: "w-full",
      order: 2
    },
    
  ];

  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de eliminar la categoría ${state.name}?`,
      order: 1,
    }
  ]

  const checkForm=()=>{

    if((!formik.values.name || formik.values.name==='') ){
        return false
    }else{
     
        return true
    }
}

  if (!state.delete) {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalItems}>
        </Container>}
      title={modalTitle}
      icon={modalIcon}
      background={modalIconBackground}
      onSubmit={submitCategory}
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
      onSubmit={submitCategory}
      acceptIsActive={true}></Modal>
  }

  return (
    <>
      <Head>
        <title>{companyName}-{categoryTitle}</title>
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
                    items:categories, 
                    headers:headers,
                    pageSize:pageSize,
                    rowsPerPageOptions:rowsPerPageOptions, 
                    checkboxSelection:checkboxSelection,
                    disableSelectionOnClick:disableSelectionOnClick,
                    density:density,
                    handleAdd : handleAdd,
                    handleDelete:handleDelete,
                    handleEdit:handleEdit,
                  isLoading:isLoading,
                    showDataGrid:true,
                    showMobileSlider:true,
                    showSearcher:true,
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

export default Categories;

