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
import useCategories from '../../hooks/useCategories';
import LayoutMain from '../../components/layouts/LayoutMain';
import Head from 'next/head'
import { companyName ,newPurchaseTitle, BASE_URL_INGREDIENTS_SERVICE, BASE_URL_PROVIDERS_SERVICE,BASE_URL_REMISSIONS_SERVICE, newRemissionTitle } from '../../config/variables';
import { Handyman } from '@mui/icons-material';
import { useCookie } from '../../hooks/useStorage';
import router from 'next/router';
import InputAutoComplete from '../../components/Form/InputAutocomplete';
import useMediaQuery from '../../hooks/useMediaQuery';
import InvalidView from '../../components/InvalidView/InvalidView';
import { parseCookie } from '../../utils/commonFunctions';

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

const NewRemission = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [formik] = useCategories(state);
  const [ingredients, setIngredients] = useState([]);
  const [providers,setProviders]=useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  
  const [error, setError] = useState('');
  const [token] = useCookie({ key: 'goin-token' })
  const isSm = useMediaQuery(' (min-width: 1024px)');
  const refetchData=()=>{
   
  }

  useEffect(() => {
  refetchData()
      Promise.all([
        fetch(`${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient/GetIngredientAll`, {headers: { Authorization: token }}),
        fetch(`${BASE_URL_PROVIDERS_SERVICE}/api/Provider`, {headers: { Authorization: token }}),
        fetch(`${BASE_URL_REMISSIONS_SERVICE}/api/Remission/GetAllRemissionType`, {headers: { Authorization: token }})
      ])
      .then((res) => {
        return Promise.all(
          res.map((res) => {
            return res.json();
          })
        );
        })
      .then( 
          (result) => { 
           
            setIngredients(result);
           
      },
      (error) => {
        setError(error);
      })
    
     
  }, [refetchData])  

  const [headers, setHeaders] = useState([
    { field: 'ingredients', headerName: 'Ingredientes', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Proveedor'}
        </strong>
      ),
      align:'left',
      headerAlign: 'left',
      flex: 0.50,
      renderCell: (params) => {
       
        return (
         <InputAutoComplete options={[1,2,3]}></InputAutoComplete>
        );
      }
    },
    { field: 'Número de factura', headerName: 'Número de factura', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Número de factura'}
        </strong>
      ),
      align:'left',
      headerAlign: 'left',
      flex: 0.50
    },
    { field: 'Número de factura', headerName: 'Número de factura', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Número de factura'}
        </strong>
      ),
      align:'left',
      headerAlign: 'left',
      flex: 0.50
    },
    { field: 'Fecha de compra', headerName: 'Fecha de compra', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Fecha de compra'}
        </strong>
      ),
      align:'left',
      headerAlign: 'left',
      flex: 0.50
    },
    { field: 'Fecha de pago', headerName: 'Fecha de pago', editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Fecha de pago'}
      </strong>
    ),
    align:'left',
    headerAlign: 'left',
    flex: 0.50
  },
  { field: 'Estado', headerName: 'Estado', editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Estado'}
      </strong>
    ),
    align:'left',
    headerAlign: 'left',
    flex: 0.50
  },
  { field: 'Valor de compra', headerName: 'Valor de compra', editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Valor de compra'}
      </strong>
    ),
    align:'left',
    headerAlign: 'left',
    flex: 0.30
  },
  
    
  ]);

  const title = "Nueva remisión";
  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"

  const handleAdd = () => {
    router.push('/administration/newPurchase')
  }

  const handleEdit = (params) => {
    const rowValues = (params.row)===undefined?params:params.row;
    setModalTitle('Editar Categoría ' + rowValues['name']);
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
      ).catch(error => {
        setError(error);
        alert(error);
      })
      setShowModal(false);
      formik.resetForm();
    }
    else if (state.id === '' && !state.delete) {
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
      const result = await res.json();

      if (result.success) {
        setShowModal(false);
        formik.resetForm();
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
      ).catch(error => {
        setError(error);
        alert(error);
      })
      setShowModal(false);
      formik.resetForm();
    }
  }

  const onClose = () => {
    dispatch({ type: 'close' });
    setShowModal(false);
    formik.resetForm();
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
      value: `¿Estas seguro de eliminar la Categoría ${state.name}?`,
      order: 1,
    }
  ]

  if (!state.delete) {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalItems}>
        </Container>}
      title={modalTitle}
     
      background={modalIconBackground}
      onSubmit={submitCategory}></Modal>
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
      onSubmit={submitCategory}></Modal>
  }

  return (
    <>
      <Head>
        <title>{companyName}-{newRemissionTitle}</title>
      </Head>
    <LayoutMain>
   {isSm? <div //className=" container mx-auto h-full overflow-y-auto  md:pb-0 pl-4 pr-4"
    className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
   >
            <Container
              items={[
                  {
                    type: "masterView",
                    title: title,
                    items: ingredients,
                    headers: headers,
                    pageSize: pageSize,
                    className: "pb-0",
                    rowsPerPageOptions: rowsPerPageOptions,
                    checkboxSelection: checkboxSelection,
                    disableSelectionOnClick: disableSelectionOnClick,
                    exportItems: false,
                   
                    showMobileSlider: false,
                    showSearcher: true,
                    //handleAdd: handleAdd,
                    handleDelete:handleDelete,
                    handleEdit:handleEdit,
                    //customFilters: dateFilters,
                    showMobileSlider:true,
                    showCustomFooter:true,
                    showSearcher:false,
                    density: density,
                    showTableForm:false,
                    showTableFormRemission:true,
                    refetchData:refetchData,
                    //totalValue:totalValue,
                  },                    
              ]}
            />
          </div>:<InvalidView></InvalidView>}
      {modalComponent} 
      <Footer></Footer> 
      </LayoutMain>
    </>
  )
}

export default NewRemission;

