import { useEffect, useState,  useReducer, } from 'react'
import LayoutMain from '../components/layouts/LayoutMain'
import { companyName , billingTitle, BASE_URL_BILLING_SERVICE, reportsTitle} from '../config/variables'
import useBilling from '../repositories/useBilling'
import Head from 'next/head'
import Container from "../components/Containers/Container";
//import Modal from '../components/Modals/Modal';
import Modal from 'react-responsive-modal'
import PrintIcon from '@mui/icons-material/Print';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import EditIcon from '@material-ui/icons/Edit';
import currencyFormatter from '../utils/formats/currencies/col';
import { getValidDateFormat ,formatDateAndHours, capitalize,parseCookie} from '../utils/commonFunctions';
import { useRouter } from 'next/router'
import HorizontalForm from '../components/Form/HorizontalForm';
import { useFormik } from 'formik';
import Tooltip from '@material-ui/core/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { alertService } from '../service/AlertService'

import WarningIcon from '@material-ui/icons/Warning';

import { useCookie } from '../hooks/useStorage';
import Footer from '../components/Footer/Footer'
import useProducts from '../repositories/useProducts'
import useReports from '../repositories/userReports'

const date = new Date();
date.setDate(date.getDate() + 1);

const initialState = {
  initialDate: formatDateAndHours(new Date().setHours(0,0,0,0)),
  endDate: getValidDateFormat(date) + ' ' + new Date(new Date().setHours(0,0,0,0)).toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1"),
  initialDateBillOnTheDay: formatDateAndHours(new Date().setHours(0,0,0,0)),
  endDateBillOnTheDay: getValidDateFormat(date) + ' ' + new Date(new Date().setHours(0,0,0,0)).toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1"),
  number: 0,
  products:{label:'Todos',id:-1},
  pdfUrl:'',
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
    case 'update':
      debugger;
      return action.payload
    case 'close':
      return initialState;
    default:
      return state;
  }
}

const Reports = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const {allProducts,loadingAllProducts}=useProducts()
  const [productsList,setProductsList]=useState([])
  const { isLoading,getPrintSaleProduct,isLoadingBillsOnTheDay,billsOnTheDay,manualGetPrintSaleProduct,manualGetReportBillOnTheDay } = useReports({initial:state.initialDate, end: state.endDate});
  const [flatSelected, setFlatSelected] = useState({})
  const [billsDay,setBillsDay]=useState([])
  const [saleProducts ,setSaleProducts]=useState([])
  const [tableSelected, setTableSelected] = useState([])
  const [virtualRoom, setVirtualRoom] = useState(null)
  const [modalTitle, setModalTitle] = useState('');
  const [showModal, setShowModal] = useState(false);
  const router = useRouter()
  const [token] = useCookie({key: 'goin-token'})


const submitClient=async ()=>{
  
  if (state.delete) {
    try{
      const res = await fetch(
        `${BASE_URL_BILLING_SERVICE}/api/Bill/${state.number}?billIds=${state.id}`,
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
  searchBillings()
  searchBillingsOnTheDay()
setShowModal(false);
alertService.success(`Factura anulada correctamente`);

}
     
    }catch(error){
      
      setShowModal(false);
      alertService.error(`No se ha podido eliminar correctamente al Usuario.`);
    }
  }
}
  const formik = useFormik({
      initialValues: {
        initialDate: state.initialDate,
        endDate: state.endDate,
        products:state.products,
        initialDateBillOnTheDay:state.initialDateBillOnTheDay,
        endDateBillOnTheDay:state.endDateBillOnTheDay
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

  const getFullName = (params) => {

    const firstName=capitalize(params.row?.client?.firstName)
    const lastName=capitalize(params.row?.client?.lastName)
      return (`${firstName|| ''} ${
        lastName || ''
      }`);
  }

  const getPaymentStatus = (params) => {
    if(params.value === "PenditPayment"){
      return "Pendiente de Pago"
    }
    if(params.value === "PaidOut"){
      return "Pagado"
    }
    if(params.value === "Canceled"){
      return "Anulada"
    }
  }

  const getPaymentMethod = (params) => {
   
    if(params.row?.paymentMediums?.cash?.length >0 && params.row?.paymentMediums?.credits?.length >0  || params.row?.paymentMediums?.cash?.length >0 && params.row?.paymentMediums?.debits?.length >0 ){
      return "Mixto"
    }else if (params.row?.paymentMediums?.cash?.length >0){
return 'Efectivo'
    }else{
      return 'Credito/Debito'
    }
    
  }

  const handleDelete = (params) => {
    const rowValues = (params.row)===undefined?params:params.row;
    const payload = {
      id: rowValues['id'],
      initialDate:state.initialDate,
      endDate:state.endDate,
      number: rowValues['number'],
      pdfUrl:rowValues['pdfUrl'],
      delete: true,
      add: false,
      edit: false
    }
    setModalTitle("Anular Factura");
    dispatch({ type: 'delete', payload: payload })
    setShowModal(true);
   
  }
  const handlePrint = (params) => {
    
    const rowValues = (params.row)===undefined?params:params.row;
    const payload = {
      id: rowValues['id'],
      initialDate:state.initialDate,
      endDate:state.endDate,
      initialDateBillOnTheDay:state.initialDateBillOnTheDay,
      endDateBillOnTheDay:state.endDateBillOnTheDay,
      products:formik.values.products,
      number: rowValues['number'],
      pdfUrl:rowValues['pdfUrl'],
      delete: false,
      add: false,
      edit: true
    }
    //window.open(rowValues['pdfUrl'])
    setModalTitle("Anular Factura");
    dispatch({ type: 'delete', payload: payload })
    setShowModal(true);
   
  }
  const onClose = () => {
    dispatch({ type: 'close' });
    setShowModal(false);
    //formik.resetForm();
  }

 
  const [headers, setHeaders] = useState([
      {
        id: 1,
        field: "report",
        headerName: "report",
        editable: false,
        renderHeader: (params) => <strong>{"Reporte"}</strong>,
        headerAlign: "center",
        align: 'center',
        valueFormatter: (params) => {
      
          return params.row?.name
        },
        flex:1
      },
      
      {
        id: 5,
        field: "actions",
        headerName: "",
        editable: false,
        disableClickEventBubbling: true,
        sortable: false,
        headerClassName: "hideColumn",
        renderHeader: (params) => <strong>{"Acciones"}</strong>,
        headerAlign: "center",
        align: 'center',
        disableColumnMenu: true,
        renderCell: (params) => {
        
          return (
            <div
              className="flex align-items-center cursor-pointer"
           
            >
               <Tooltip title='Imprimir' className='flex items-center' arrow>
                  
                  <MenuItem className='flex items-center'  onClick={() => {
                 
                    //window.open(params.row.pdfUrl)
                    handlePrint(params) }}>
                    <PrintIcon className={"text-blue-400"}/>
                </MenuItem></Tooltip>
             
            </div>
          );
        },
        flex:1
      },
  ]);

  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "standard";
  
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"
  const modalContainerClasses = "w-4/5"

  useEffect(() => {
    if(allProducts){
      const prods = allProducts.map((product) => {
        
        return { label: capitalize(product.name), id: product.id };
      });
      setProductsList(prods.concat({label:'Todos',id:-1}))

    }
  
    searchBillings();
    searchBillingsOnTheDay()
  }, [allProducts])

  const handleAdd = () => {
    router.push("./create-billing");
  };

  const checkFieldValidation = (value, touched) => {
    if (touched && value) {
      return true;
    } else {
      return false;
    }
  }

  const handleDateChange = (field, value) => {

    formik.setFieldValue(field, formatDateAndHours(value));
  }
  const handleProductsChange = (field, value) => {
 
        formik.setFieldValue(field, value);
      }

  const searchBillings = async () => {
    await manualGetPrintSaleProduct({initial: formatDateAndHours(formik.values.initialDate),  
                            end:formatDateAndHours(formik.values.endDate),productId:formik.values.products})

  
  }
  const searchBillingsOnTheDay = async () => {
    

  await manualGetReportBillOnTheDay({initial: formatDateAndHours(formik.values.initialDateBillOnTheDay),  
                              end:formatDateAndHours(formik.values.endDateBillOnTheDay)})
  }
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
          controlClasses: "w-full lg:w-3/4",
          labelClassName: "inline w-full ",
          inputContainerClassName: "inline-block w-full  h-full ",
          inputClassName: "border border-gray-200 rounded w-full lg:w-3/4	 ",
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
          controlClasses: "w-full lg:w-3/4",
          labelClassName: "inline w-full",
          inputContainerClassName: "inline-block w-full  h-full ",
          inputClassName: "border border-gray-200 rounded w-full lg:w-3/4	 ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          format: "dd/MM/yyyy HH:mm:ss",
          helperText: { value: formik.errors.endDate },
          minDate: formik.values.initialDate,
          maxDate:date,
          error: { value: checkFieldValidation(formik.errors.endDate, formik.touched.endDate) },
          value: { value: formik.values.endDate },
          onChange: { value: (value) => handleDateChange('endDate', value) },
          onBlur: { value: (value) => handleDateChange('endDate', value) },
        },   
        {
          name: "products",
          type: "inputAutoComplete",
          order: 2,
          labelText: "Productos",
          controlClasses: "w-full lg:w-1/2",
          labelClassName: "inline w-full",
          inputContainerClassName: "inline-block w-full  h-full ",
          inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
          inputWidth:250,
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          format: "dd/MM/yyyy HH:mm:ss",
          helperText: { value: formik.errors.endDate },
          options:productsList,
          minDate: formik.values.initialDate,
          error: { value: checkFieldValidation(formik.errors.endDate, formik.touched.endDate) },
          value: formik.values.products ,
          onChange: (e,value) => handleProductsChange('products', value) ,
          //onBlur: { value: (value) => handleDateChange('endDate', value) },
        },     
      ]
    },
    {
      type: "button",
      visible: true,
      value: "Buscar",
      className:"cursor-pointer border rounded p-2 pl-4 pr-4 bg-blue-goin text-white block hover:bg-blue-goin-hover",
      onClick: searchBillings
    }
  ]
  const dateFiltersForDianItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      className:'w-5/6	 flex flex-row justify-between items-center ',
      formClassName:'flex flex-row justify-around items-center w-full',
      formItems: [
        {
          name: "initialDateBillOnTheDay",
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
          helperText: { value: formik.errors.initialDateBillOnTheDay },
          error: { value: checkFieldValidation(formik.errors.initialDateBillOnTheDay, formik.touched.initialDateBillOnTheDay) },
          value: { value: formik.values.initialDateBillOnTheDay },
          onChange: { value: (value) => handleDateChange('initialDateBillOnTheDay', value) },
          onBlur: { value: (value) => handleDateChange('initialDateBillOnTheDay', value) },
        },
        {
          name: "endDateBillOnTheDay",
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
          helperText: { value: formik.errors.endDateBillOnTheDay },
          minDate: formik.values.initialDate,
          maxDate:date,
          error: { value: checkFieldValidation(formik.errors.endDateBillOnTheDay, formik.touched.endDateBillOnTheDay) },
          value: { value: formik.values.endDateBillOnTheDay },
          onChange: { value: (value) => handleDateChange('endDateBillOnTheDay', value) },
          onBlur: { value: (value) => handleDateChange('endDateBillOnTheDay', value) },
        },     
      ]
    },
    {
      type: "button",
      visible: true,
      value: "Buscar",
      className:"cursor-pointer border rounded p-2 pl-4 pr-4 bg-blue-goin text-white block hover:bg-blue-goin-hover",
      onClick: searchBillingsOnTheDay
    }
  ]

  let modalComponent;
 
  const dateFilters = (<Container containerClassName=" w-full flex flex-row items-center justify-center mb-8" items={dateFiltersItems}></Container>)
  const dateFiltersForDian = (<Container containerClassName=" w-full flex flex-row items-center justify-center mb-8" items={dateFiltersForDianItems}></Container>)
  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de anular factura número ${state.number}?`,
      order: 1,
    }
  ]
  if (state.edit) {
    modalComponent = <Modal open={showModal}
      onClose={onClose}
    //className='pb-8 h-screen '
      //title={modalTitle}
      //icon={modalDeleteIcon}
      //background={modalIconDeleteBackground}
      classNames={{
        modal: "w-screen"
    }}
      center
      closeIcon={<>x</>}
      onSubmit={ submitClient}>

<iframe src={state.pdfUrl} className='w-full pt-8 ' style={{height:'580px'}} frameBorder="0"  type="application/pdf"/>
      </Modal>
  }

  if (state.delete) {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalDeleteItems}>
        </Container>}
      title={modalTitle}
      icon={modalDeleteIcon}
      background={modalIconDeleteBackground}
      onSubmit={ submitClient}></Modal>
  }
  
  return (
      <>
      <Head>
          <title>
              {companyName}-{reportsTitle}
          </title>
      </Head>
      <LayoutMain>
          <div  className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10">
            <Container
              items={[
                  {
                    type: "masterView",
                    title: "reporte productos",
                    items: getPrintSaleProduct?.length>0?getPrintSaleProduct:[],
                   
                    headers: headers,
                    pageSize: pageSize,
                    className: "pb-0",
                    rowsPerPageOptions: rowsPerPageOptions,
                    checkboxSelection: checkboxSelection,
                    disableSelectionOnClick: disableSelectionOnClick,
                    exportItems: false,
                  customFilters:dateFilters,
                    showMobileSlider: false,
                    showSearcher: false,
                  
                   isLoading:isLoading,
                    density: density,
                    showDataGrid:true,
                  },  
                  {
                    type: "masterView",
                   title:'Reportes dian',
                   items:billsOnTheDay?.length>0?billsOnTheDay:[],
                    headers: headers,
                    pageSize: pageSize,
                    className: "pb-0",
                    rowsPerPageOptions: rowsPerPageOptions,
                    checkboxSelection: checkboxSelection,
                    disableSelectionOnClick: disableSelectionOnClick,
                    exportItems: false,
                    customFilters:dateFiltersForDian,
                    showMobileSlider: false,
                    showSearcher: false,
                  isLoading:isLoadingBillsOnTheDay,
                  
                   
                    density: density,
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

export default Reports

