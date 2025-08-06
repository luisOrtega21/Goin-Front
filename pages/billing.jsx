import { useEffect, useState,  useReducer, } from 'react'
import LayoutMain from '../components/layouts/LayoutMain'
import { companyName , billingTitle, BASE_URL_BILLING_SERVICE} from '../config/variables'
import useBilling from '../repositories/useBilling'
import Head from 'next/head'
import Container from "../components/Containers/Container";
import Modal from '../components/Modals/Modal';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import EditIcon from '@material-ui/icons/Edit';
import currencyFormatter from '../utils/formats/currencies/col';
import { getValidDateFormat ,formatDateAndHours, capitalize, sortFromHigestToLower} from '../utils/commonFunctions';
import { useRouter } from 'next/router'
import HorizontalForm from '../components/Form/HorizontalForm';
import { useFormik } from 'formik';
import Tooltip from '@material-ui/core/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { alertService } from '../service/AlertService'
import { parseCookie } from '../utils/commonFunctions';
import useMediaQuery from '../hooks/useMediaQuery'

import WarningIcon from '@material-ui/icons/Warning';

import { useCookie } from '../hooks/useStorage';
import Footer from '../components/Footer/Footer'

const date = new Date();
date.setDate(date.getDate() + 1);

const initialState = {
  initialDate: formatDateAndHours(new Date().setHours(0,0,0,0)),
  //initialDate: formatDateAndHours(new Date(new Date().setDate(new Date().getDate()-1))),
  endDate: getValidDateFormat(date) + ' ' + new Date(new Date().setHours(0,0,0,0)).toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1"), 
  number: 0,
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

const billing = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [loading,setLoading]=useState(true)
  const { billings, manualGetBillings } = useBilling({initial:state.initialDate, end: state.endDate});
  const [flatSelected, setFlatSelected] = useState({})
  const [orderedBillings,setOrderedBillings]=useState([])
  const isSm = useMediaQuery(' (min-width: 640px)');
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
        `${BASE_URL_BILLING_SERVICE}/api/Bill/bills/${state.id}`,
        {
          headers: {
            'accept': '*/*',
            'Content-Type': 'application/json-patch+json',
            Authorization: token
          },
          body:
          JSON.stringify( [
              {
               "path": "/paymentStatus",
               "op": "replace",
               "value": "Annulled"
             }
           ]),
          
          method: 'PATCH'
        }
      )
    
      if(res.status===201 || res.status===200 || res.status===204 ){
        searchBillings()
setShowModal(false);
alertService.success(`Factura anulada correctamente`);
        return;
      } else {
        res.text().then(text => {
          alertService.error(text);
          setShowModal(false)})
       
      }    


     
    }catch(error){
      
  console.log(error)
      alertService.error(`No se ha podido anular correctamente la factura.`);
    }
  }
}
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
    if(params.value === "Annulled"){
      return "Anulada"
    }
  }

  const getPaymentMethod = (params) => {
let paymentMethod=[]

params.row.paymentMediums.map((paymentMedium)=>{
     
     if(paymentMedium.type===0){
      paymentMethod.push('Efectivo')
     }
     if(paymentMedium.type===1){
      paymentMethod.push('Debito')
    }
    if(paymentMedium.type===2){
      paymentMethod.push('Credito')
    }
   })
   
    if((paymentMethod.includes('Efectivo') && paymentMethod.includes('Credito') )|| (paymentMethod.includes('Efectivo') && paymentMethod.includes('Debito') )){
      return "Mixto"
    }else if (paymentMethod.includes('Efectivo')){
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
      delete: true,
      add: false,
      edit: false
    }
    setModalTitle("Anular Factura");
    dispatch({ type: 'delete', payload: payload })
    setShowModal(true);
   
  }

  const onClose = () => {
    dispatch({ type: 'close' });
    setShowModal(false);
    formik.resetForm();
  }

 
  const [headers, setHeaders] = useState([
      {
        id: 1,
        field: "number",
        headerName: "Número",
        editable: false,
        renderHeader: (params) => <strong>{"Número"}</strong>,
        headerAlign: "center",
        align: 'center',
        flex:1,
        type:'text',
        cellClassName:(params)=>params.row?.paymentStatus==='Annulled'?'promotionStatus':null,
      },
      {id: 2,
          field: 'date', headerName: 'Fecha', editable: false,
          renderHeader: (params) => (
            <strong>
              {'Fecha'}
            </strong>
          ),
          headerAlign: 'center',
          align: 'center',
          type: 'date',
          valueFormatter: (params) => {
            const valueFormatted = new Date(params.value);
          
            return new Intl.DateTimeFormat('es-CO',{ timeStyle: "medium",
            dateStyle: "short"}).format(valueFormatted);
          },
          cellClassName:(params)=>params.row?.paymentStatus==='Annulled'?'promotionStatus':null,
          flex:1
        },
      
      {
        id: 3,
        field: "client",
        headerName: "Cliente",
        editable: false,
        renderHeader: (params) => <strong>{"Cliente"}</strong>,
        headerAlign: "center",
        align: 'center',
        type: "text",
        valueGetter: getFullName,
        cellClassName:(params)=>params.row?.paymentStatus==='Annulled'?'promotionStatus':null,
        flex:1
      },
      {
        id: 4,
        field: "paymentStatus",
        headerName: "Estado",
        editable: false,
        renderHeader: (params) => <strong>{"Estado"}</strong>,
        valueGetter: getPaymentStatus,
        cellClassName:(params)=>params.row?.paymentStatus==='Annulled'?'promotionStatus':null,
        headerAlign: "center",
        align: 'center',
        type: "text",
        flex:1
      },
      {
        id: 4,
        field: "wayToPay",
        headerName: "Forma de Pago",
        editable: false,
        renderHeader: (params) => <strong>{"Pago"}</strong>,
        valueGetter: getPaymentMethod,
        cellClassName:(params)=>params.row?.paymentStatus==='Annulled'?'promotionStatus':null,
        headerAlign: "center",
        align: 'center',
        type: "text",
        flex:1
      },
      {
        id: 4,
        field: "invoiceTotal",
        headerName: "Total",
        editable: false,
        renderHeader: (params) => <strong>{"Total"}</strong>,
        valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
        cellClassName:(params)=>params.row?.paymentStatus==='Annulled'?'promotionStatus':null,
        headerAlign: "center",
        align: 'center',
        type: "number",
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
        cellClassName:(params)=>params.row?.paymentStatus==='Annulled'?'promotionStatus':null,
        renderCell: (params) => {
          return (
            <div
              className={params.row.paymentStatus==='Annulled'?"d-flex align-items-center pointer-events-none":"d-flex align-items-center cursor-pointer"}
             
            >
                <Tooltip title='Anular' className='flex items-center' arrow>
                  <MenuItem className='flex items-center'  onClick={() => {
                    handleDelete(params); }}>
                    <DeleteOutlineOutlinedIcon className={"text-red-400"}/>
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
    searchBillings().then(()=>setLoading(false));
  }, [])
  useEffect(()=>{
if(billings){

  const orderBills=sortFromHigestToLower(billings)
  
}
  },[billings])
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

  const searchBillings = async () => {
  
    await manualGetBillings({initial: formatDateAndHours(formik.values.initialDate),  
                            end:formatDateAndHours(formik.values.endDate)})
  }

  const dateFiltersItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      className:isSm?'w-5/6	 flex flex-row justify-between items-center ':'w-5/6	 flex flex-col justify-center items-center ',
      formClassName:isSm?'flex flex-row justify-around items-center w-full':'flex flex-col justify-center items-center w-full',
      formItems: [
        {
          name: "initialDate",
          type: "dateTime",
          order: 1,
          labelText: "Desde",
          controlClasses: "w-full md:w-4/5 lg:w-1/2 text-sm ",
          labelClassName: "inline w-full text-sm ",
          inputContainerClassName: "inline-block w-full  h-full text-sm ",
          inputClassName: "border border-gray-200 rounded w-full md:w-4/5	 lg:w-1/2 text-sm ",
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
          controlClasses: "w-full md:w-4/5 lg:w-1/2 text-sm",
          labelClassName: "inline w-full",
          inputContainerClassName: "inline-block w-full  h-full ",
          inputClassName: "border border-gray-200 rounded w-full  md:w-4/5 lg:w-1/2 text-sm",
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
      className:"cursor-pointer border rounded p-2 pl-4 pr-4 bg-blue-goin text-white block hover:bg-blue-goin-hover",
      onClick: searchBillings
    }
  ]
 

  let modalComponent;
  const dateFilters = (<Container containerClassName={isSm?" w-full flex flex-row items-center justify-center mb-8":" w-full flex flex-col items-center justify-center mb-8"} items={dateFiltersItems}></Container>)
  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de anular factura número ${state.number}?`,
      order: 1,
    }
  ]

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
      onSubmit={ submitClient}
      acceptIsActive={true}></Modal>
  }
  (billings)
  return (
      <>
      <Head>
          <title>
              {companyName}-{billingTitle}
          </title>
      </Head>
      <LayoutMain>
          <div //className=" container mx-auto h-full overflow-y-auto "
            className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
          >
            <Container
              items={[
                  {
                    type: "masterView",
                    title: "Facturación",
                    items: billings?.length>0 ?(billings) : [],
                    headers: headers,
                    pageSize: pageSize,
                    className: "pb-0",
                    rowsPerPageOptions: rowsPerPageOptions,
                    checkboxSelection: checkboxSelection,
                    disableSelectionOnClick: disableSelectionOnClick,
                    exportItems: false,
             
                    showMobileSlider:true,
                    showSearcher: false,
                    handleAdd: handleAdd,
                    customFilters: dateFilters,
                    density: density,
                    showDataGrid:true,
                    isLoading:loading,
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
export default billing

