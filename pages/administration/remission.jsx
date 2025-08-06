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
import { companyName ,purchasesTitle, BASE_URL_INGREDIENTS_SERVICE, BASE_URL_REMISSIONS_SERVICE, BASE_URL_PRODUCTS_SERVICE, remissionTitle } from '../../config/variables';
import { Handyman } from '@mui/icons-material';
import { useCookie } from '../../hooks/useStorage';
import router from 'next/router';
import { getValidDateFormat,formatDateAndHours } from '../../utils/commonFunctions';
import { capitalize,parseCookie } from '../../utils/commonFunctions';
import currencyFormatter from '../../utils/formats/currencies/col';
import useRemissions from '../../repositories/useRemissions'
import { useFormik } from 'formik';
import useMediaQuery from '../../hooks/useMediaQuery';
import InvalidView from '../../components/InvalidView/InvalidView';

const date = new Date();
date.setDate(date.getDate() + 1);

const initialState = { id: '', initialDate:  formatDateAndHours(new Date().setHours(0,0,0,0)),
endDate: getValidDateFormat(date) + ' ' + new Date(new Date().setHours(0,0,0,0)).toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1"),
  name: '', test: '', delete: false}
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

const Remission = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const isSm = useMediaQuery(' (min-width: 1024px)');
  
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  
  const [error, setError] = useState('');
  const [token] = useCookie({ key: 'goin-token' })
  const [inputOptions,setInputOptions]=useState([])
  const [totalValue,setTotalValue]=useState(0)
  const { purchases,isLoading, manualGetPurchases } = useRemissions({initial:state.initialDate, end: state.endDate});
const [ingredients,setIngredients]=useState([])

  const searchPurchases = async () => {
    await manualGetPurchases({initial: formatDateAndHours(formik.values.initialDate),  
                            end:formatDateAndHours(formik.values.endDate)})
    if(purchases){
    
      setCategories(()=>purchases)
    }                     
  }

  useEffect(() => {
   searchPurchases()
      Promise.all([
        //fetch(`${BASE_URL_REMISSIONS_SERVICE}/api/Remission/GetAll?initialDate=${formatDateAndHours(formik.values.initialDate)}&endDate=${formatDateAndHours(formik.values.endDate)}`, {headers: { Authorization: token }}),
        fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Ingredient/GetIngredientAll`, {headers: { Authorization: token }})
      ])
      .then((res) => {
        return Promise.all(
          res.map((res) => {
            return res.json();
          })
        );
        })
      .then((data) => { 
        
            //const purchasesData=data[0]
            const ingredientsData=data[0]
            const allData=ingredientsData.concat(purchases?purchases:[])
       
            const options=allData?.map((option)=>{
              return capitalize(option.provider?.nameCompany)  || capitalize(option.name)
            })
            const totalPurchases=purchases?.map((purchase)=>purchase.total)
            if(totalPurchases?.length>0){
              const finalValue=totalPurchases.reduce((a,b)=>a+b)
              const finalValueFormat=currencyFormatter.format(Number(finalValue))
              setTotalValue(finalValueFormat)
          }
            setIngredients(ingredientsData)
            setInputOptions(options)
            //setCategories(purchasesData);
      },
      (error) => {
        setError(error);
      })
    
     
  }, [])  



  const formik = useFormik({
    initialValues: {
      initialDate: state.initialDate,
      endDate: state.endDate
    },
    enableReinitialize: true,
    validate: (values) => {
      const today = new Date();
      const errors = {}
    if(values.endDate<=values.initialDate || state.endDate<=state.initialDate ){
      
      errors.endDate='La fecha final no puede ser mayor a la inicial.'
    }
      return errors;
    },
    onSubmit: (values) => {
      submitClient();
    },
  })


  const [headers, setHeaders] = useState([
    { field: 'ingredient', headerName: 'Ingrediente', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Ingrediente'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.50,
      valueFormatter: (params) =>capitalize(params.row?.ingredients[0]?.name)
    },
    { field: 'Número de remisión', headerName: 'Número de remisión', editable: false, 
      renderHeader: (params) => (
        
        <strong>
          {'Número de remisión'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.50,
      valueFormatter: (params) =>(params.row?.id)
    },
    { field: 'movimiento', headerName: 'Movimiento', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Movimiento'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.50,
      valueFormatter: (params) =>capitalize(params.row?.remissionType?.name)
    },
    { field: 'Fecha de movimiento', headerName: 'Fecha de movimiento', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Fecha de movimiento'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 1,
        valueFormatter: (params) => {
            const valueFormatted = new Date(params.row?.date);
          
            return new Intl.DateTimeFormat('es-CO',{ timeStyle: "medium",
            dateStyle: "short"}).format(valueFormatted);
          },
    },
    { field: 'Cantidad', headerName: 'Cantidad', editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Cantidad'}
      </strong>
    ),
    align:'center',
    headerAlign: 'center',
    flex: 0.50
  },
  { field: 'Valor de compra', headerName: 'Valor de compra',headerClassName: 'hideColumn' , editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Valor de compra'}
      </strong>
    ),
    align:'center',
    headerAlign: 'center',
    flex: 0.50,
    disableColumnMenu: true,
    valueFormatter: (params) => currencyFormatter.format(Number(params.row?.total))
  },
  
    
  ]);

  const title = "Remisiones";
  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  const modalIcon = <LocalCafeRoundedIcon style={{ color: 'white', fontSize: 25 }} ></LocalCafeRoundedIcon>
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"
  
  const handleAdd = () => {
    router.push('/administration/newRemission')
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

  const checkFieldValidation = (value, touched) => {
    if (touched && value) {
      return true;
    } else {
      return false;
    }
  }

  const handleDateChange = (field, value) => {
  
    formik.setFieldValue(field, new Date(getValidDateFormat(value)));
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

  const dateFiltersItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      className:'w-5/6	 flex flex-row justify-between items-center ',
      formClassName:'flex flex-row justify-around items-center w-full',
      formItems: [
        
        {
          name: "initialDate",
          type: "dateTime",
          order: 1,
          labelText: "Desde",
          controlClasses: "w-full lg:w-1/2",
          labelClassName: "inline w-full ",
          inputContainerClassName: "inline-block w-full  h-full ",
          inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          format: "dd/MM/yyyy HH:mm:ss",
          helperText: { value: formik.errors.initialDate },
          error: { value: checkFieldValidation(formik.errors.initialDate, formik.touched.initialDate) },
          value: { value: formik.values.initialDate },
          onChange: { value: (value) => handleDateChange('initialDate', value) },
          onBlur: { value: (value) => handleDateChange('initialDate', value) },
         
        },
        {
          name: "endDate",
          type: "dateTime",
          order: 2,
          labelText: "Hasta",
          controlClasses: "w-full lg:w-1/2",
          labelClassName: "inline w-full",
          inputContainerClassName: "inline-block w-full  h-full ",
          inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          format: "dd/MM/yyyy HH:mm:ss",
          minDate: formik.values.initialDate,
          maxDate:date,
          helperText: { value: formik.errors.endDate },
          //error: formik.errors.endDate ,
          value: { value: formik.values.endDate },
          minDate: formik.values.initialDate,
          onChange: { value: (value) => handleDateChange('endDate', value) },
          onBlur: { value: (value) => handleDateChange('endDate', value) },
        },     
      ]
    },
    {
      type: "button",
      visible: true,
      value: "Buscar",
      className:"cursor-pointer border rounded p-2 pl-4 pr-4 bg-blue-goin text-white hover:bg-blue-goin-hover",
      onClick: searchPurchases
    }
  ]
  const dateFilters = (<Container containerClassName=" w-full flex flex-row items-center justify-center mb-8" items={dateFiltersItems}></Container>)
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
      icon={modalIcon}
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
        <title>{companyName}-{remissionTitle}</title>
      </Head>
    <LayoutMain>
 
         {isSm? <div //className=" container mx-auto h-full overflow-y-auto pb-12"
          className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
         >
         <Container
              items={[
                  {
                    type: "masterView",
                    isLoading:isLoading,
                    title: title,
                    items: purchases ? purchases : [],
                    headers: headers,
                    pageSize: pageSize,
                    className: "pb-0",
                    rowsPerPageOptions: rowsPerPageOptions,
                    checkboxSelection: checkboxSelection,
                    disableSelectionOnClick: disableSelectionOnClick,
                    exportItems: false,
                   
                    showMobileSlider: false,
                    showSearcher: false,
                    handleAdd: handleAdd,
                    handleDelete:handleDelete,
                handleEdit:handleEdit,
                    customFilters: dateFilters,
                    density: density,
                    showDataGrid:false,
                    showRemissionMasterView:true,
                    showCustomFooter:true,
                    totalValue:totalValue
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

export default Remission;

