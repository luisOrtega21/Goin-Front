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
import { companyName ,purchasesTitle, BASE_URL_INGREDIENTS_SERVICE, BASE_URL_PURCHASES_SERVICE, BASE_URL_PRODUCTS_SERVICE } from '../../config/variables';
import { Handyman } from '@mui/icons-material';
import { useCookie } from '../../hooks/useStorage';
import router from 'next/router';
import { getValidDateFormat,formatDateAndHours } from '../../utils/commonFunctions';
import { capitalize,parseCookie } from '../../utils/commonFunctions';
import currencyFormatter from '../../utils/formats/currencies/col';
import usePurchases from '../../repositories/usePurchases'
import { useFormik } from 'formik';
import useMediaQuery from '../../hooks/useMediaQuery';
import InvalidView from '../../components/InvalidView/InvalidView';

const date = new Date();
date.setDate(date.getDate() + 1);

const initialState = { id: '', initialDate: formatDateAndHours(new Date().setHours(0,0,0,0)),
endDate: getValidDateFormat(date) + ' ' + new Date(new Date().setHours(0,0,0,0)).toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1"),  name: '', test: '', delete: false}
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

const Purchases = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const isSm = useMediaQuery(' (min-width: 1024px)');
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

  const [error, setError] = useState('');
  const [token] = useCookie({ key: 'goin-token' })
  const [inputOptions,setInputOptions]=useState([])
  const [totalValue,setTotalValue]=useState(0)
  const { purchases, manualGetPurchases,isLoading } = usePurchases({initial:state.initialDate, end: state.endDate});
let finalValue=0

  const searchPurchases = async () => {
    await manualGetPurchases({initial: formatDateAndHours(formik.values.initialDate),  
                            end:formatDateAndHours(formik.values.endDate)})
    if(purchases){
      setCategories(purchases)
    }                     
  }

  useEffect(() => {
   searchPurchases()
      Promise.all([
        //fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Purchase/GetPurchaseSearch`, {headers: { Authorization: token }}),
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
      return errors;
    },
    onSubmit: (values) => {
      submitClient();
    },
  })


  const [headers, setHeaders] = useState([
    { field: 'provider', headerName: 'Proveedor', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Proveedor'}
        </strong>
      ),
      align:'left',
      headerAlign: 'left',
      flex: 0.50,
      valueFormatter: (params) => params.row?.provider?.nameCompany
    },
 
    { field: 'Número de factura', headerName: 'Número de factura', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Número de factura'}
        </strong>
      ),
      align:'left',
      headerAlign: 'left',
      flex: 0.50,
      valueFormatter: (params) => {
      
        return params.row?.number
      }
    },
    { field: 'Fecha de compra', headerName: 'Fecha de compra', editable: false, 
      renderHeader: (params) => (
        <strong>
          {'Fecha de compra'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.60,
     valueFormatter: (params) => {
            const valueFormatted = new Date(params.row?.date);
          
            return new Intl.DateTimeFormat('es-CO',{ timeStyle: "medium",
            dateStyle: "short"}).format(valueFormatted);
          },
    },
    { field: 'Próximo pago', headerName: 'Próximo pago', editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Próximo pago'}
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
    flex: 0.50,
    valueFormatter: (params) => {
      
      return params.row?.isPaid?'Pagado':'Por pagar'
    }
  },
  { field: 'Valor de compra', headerName: 'Valor de compra',headerClassName: 'hideColumn' , editable: false, 
    renderHeader: (params) => (
      <strong>
        {'Valor de compra'}
      </strong>
    ),
    align:'center',
    headerAlign: 'left',
    flex: 0.5,
    disableColumnMenu: true,
    valueFormatter: (params) => currencyFormatter.format(Number(params.row?.total))
  },
  
    
  ]);

  const title = "Órdenes de compra";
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
        //{
        //  name: "filter",
        //  type: "inputAutoComplete",
        //  order: 1,
        //  labelText: "Desde",
        //  controlClasses: "w-full ",
        //  labelClassName: "inline w-full ",
        //  inputContainerClassName: "flex flex-row justify-center mr-4 ml-4 w-1/6	 h-full ",
        //  inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
        //  minLength: 2,
        //  maxLength: 10,
        //  required: true,
        //  readOnly: false,
        //  format: "dd/MM/yyyy",
        //  helperText: { value: formik.errors.initialDate },
        //  error: { value: checkFieldValidation(formik.errors.initialDate, formik.touched.initialDate) },
        //  value: { value: formik.values.initialDate },
        //  onChange: { value: (value) => handleDateChange('initialDate', value) },
        //  onBlur: { value: (value) => handleDateChange('initialDate', value) },
        //  options:inputOptions,
        //  labelText:'Filtrar'
        //,
        {
          name: "initialDate",
          type: "date",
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
          type: "date",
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
          error: { value: checkFieldValidation(formik.errors.endDate, formik.touched.endDate) },
          value: { value: formik.values.endDate },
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
  const totalPurchases=purchases?.map((purchase)=>purchase.total)
  if(totalPurchases?.length>0){
     finalValue=totalPurchases.reduce((a,b)=>a+b)
  
}
  return (
    <>
      <Head>
        <title>{companyName}-{purchasesTitle}</title>
      </Head>
    <LayoutMain>
    {isSm?<div //className=" container mx-auto h-full overflow-y-auto "
     className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
    >
          <Container
              items={[
                  {
                    type: "masterView",
                    title: title,
                    items: purchases ? purchases : [],
                    isLoading:isLoading,
                    headers: headers,
                    pageSize: pageSize,
                    className: "pb-0",
                    rowsPerPageOptions: rowsPerPageOptions,
                    checkboxSelection: checkboxSelection,
                    disableSelectionOnClick: disableSelectionOnClick,
                    exportItems: false,
                    
                    showMobileSlider: false,
                    showSearcher: true,
                    handleAdd: handleAdd,
                    handleDelete:handleDelete,
                    handleEdit:handleEdit,
                    customFilters: dateFilters,
                    showMobileSlider:true,
                    showCustomFooter:true,
                    showSearcher:false,
                    showDataGrid:true,
                    density: density,
                    showDataGrid:false,
                    showPurchasesMasterView:true,

                    totalValue:currencyFormatter.format(Number(finalValue)),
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

export default Purchases;

