import { useEffect, useState,useReducer ,useCallback} from 'react'
import LayoutMain from '../components/layouts/LayoutMain'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Drag from '../components/Billing-Rom/Drag'
import { useScreenType } from '../hooks/useScreenType'
import Table from '../components/Billing-Rom/Table'
import NavBar from '../components/Billing-Rom/navbar/NavBar'
import { BASE_URL_CLIENTS_SERVICE, BASE_URL_ORDERS_SERVICE, BASE_URL_PRODUCTS_SERVICE, companyName, createBillTitle } from '../config/variables'
import useProducts from '../repositories/useProducts'
import useClients from '../repositories/useClients'
import useBilling from '../repositories/useBilling'
import useTables from '../repositories/useTables'
import { useOrders } from '../repositories/useOrders'
import { Formik, useFormik } from 'formik';
import Head from 'next/head'
import Container from "../components/Containers/Container";
import {getValidDateFormat,checkFieldValidation,capitalize, sum, handleCurrencyChange,parseCookie} from '../utils/commonFunctions'
import OrderItemsBilling from '../components/Billing-Rom/OrderItemsBilling'
import { useCookie } from '../hooks/useStorage'
import { Autocomplete, InputAdornment, Select, TextField } from '@mui/material';
import CurrencyInput from 'react-currency-input-field';
import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import InputSelect from '../components/Form/InputSelect';
import currencyFormatter from '../utils/formats/currencies/col';
import ClientComponent from '../components/ClientComponent/ClientComponent';
import Modal from "react-responsive-modal";
import useMediaQuery from '../hooks/useMediaQuery';
import Router from "next/router";
import InvalidView from '../components/InvalidView/InvalidView';
import { alertService } from '../service/AlertService';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import NumberFormat from 'react-number-format';




const initialState = {
    initialDate: getValidDateFormat(new Date()),
    endDate: getValidDateFormat(new Date()), 
    tables:[],
    number: 0,
    wayToPay:0,
    tableNumber:'',
    paymentStatus:0,
    documentType:0,
    documentNumber:{ label: "", id: "" },
    invoiceSubTotal: 0,
    productIVA: 0,
    invoiceTotal: 0,
    totalOrder:0,
    totalWithDiscount:0,
    changePayment:0,
    discount:0,
    discountType:0,
    cashPayment:0,
    cardPayment:0,
    totalFinal:0,
    fullName:'',
    lastName:'',
    email:'',
    phoneNumber:'',
    address:'',
    clientId:'',
    delete: false,
    add: true,
    edit: false,
    createClient:false
  }
  
  const reducer = (state, action) => {
    switch (action.type) {
      case 'add':
        return initialState;
      case 'delete':
        return action.payload
      case 'update': 
        
        return action.payload
        case 'createClient': 
     
        return action.payload
      case 'close':
        return initialState;
      default:
        return state;
    }
  }

const CreateBilling = () => {
   //FACTURACION STATES
   const [state, dispatch] = useReducer(reducer, initialState)
   const [token] = useCookie({ key: 'goin-token' })
   const {clients}=useClients()
   const {flats,loadingGetFlats,refetch}=useTables()
   const {GetPaymentStatus,createBill}=useBilling({initial:null,end:null})
   const [tablesData,setTablesData]=useState([])
   const [clientsData,setClientsData]=useState([])
   const {getOrder} = useOrders({ id: null })
  const [paymentMethods,setPaymentMethod]=useState([])
  const [paymentStatus,setPaymentStatus]=useState([])
  const [newTables,setNewTables]=useState([])
  const [busyTables,setBusyTables]=useState([])
  const [idOptions,setIdOptions]=useState([])
  const [showClientModal, setShowClientModal] = useState(false);
  const [createdClientId,setCreatedClientId]=useState(null)

  const isSm = useMediaQuery(' (min-width: 1440px)');
  const isMobile = useMediaQuery(' (max-width: 767px)');

  const [inputList, setInputList] = useState([
    {
      //ingredient: "",
    
      totalProduct: '',
    
      cardType:'',
      voucher:''
    },
  ]);

  const documentTypes = [
    { id: -1, name: "Seleccione una Opción" },
    { id: 0, name: "Cédula Ciudadania" },
    { id: 1, name: "Cédula Extranjeria" },
    { id: 2, name: "Pasaporte" },
  ]
  const radioOptions = [
   
    { id: 0, name: "Porcentaje" },
    { id: 1, name: "Efectivo" },
  ]
  

  let totalPurchase = [];
  let changePayment=0
  let modalComponent;
  let btnClass;
  let checkCards
  let emptyValues=[]
  let btnActive= "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm";
  let btnDisabled= "pointer-events-none	opacity-50 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm";
  let addCards=true
  let errorMsj={active:false,
  message:''}
  const marginTop = "11%"

  const orderByCategories = useCallback(() => {
setClientsData(()=>[...clients])
let tablesArray=[]

const tables=flats?.map((flat)=>{
  const tablesWithHisFlatNumber=flat.tables?.map((table)=>{
    table.flatNumber=flat.number
    return table
  })

    const a=tablesWithHisFlatNumber?.filter((table) => table.state === "Busy" && table.order!==null  && table.order.status === 0)
    
  
    tablesArray.push(a)
})


let combinedTables = [].concat.apply([], tablesArray);

const formattedTables=combinedTables?.map((item,index)=>{
 
    return{ id:index,name:`Mesa ${item.number} - Piso ${item.flatNumber}`, tableId:item.id,orderId:item.order?.id}})

    const optionsIdClients=clients?.map((option,i)=>{
      return { id:i, label:option.documentNumber}
    })
    
    const renamePaymentMethod=[{id:0,name:'Debito'},{id:1,name:'Credito'}]
    
    const renamePaymentStatus=GetPaymentStatus?.map((paySatus)=>{
      const PaymentStatus = {
        "PenditPayment": "Pendiente",
        "PaidOut": "Pago",
        "Canceled": "Cancelado",
     
    }
      return {id:paySatus.id,name:PaymentStatus[paySatus.name]}
    
    })
    
    setNewTables(formattedTables)
    setBusyTables(formattedTables)
    setIdOptions(optionsIdClients)
    setPaymentMethod(renamePaymentMethod)
    setPaymentStatus(renamePaymentStatus)   
       
        
      
      }, [clients,GetPaymentStatus,flats]);

useEffect(() => {
    
    if (!GetPaymentStatus  || !clients || !flats) return;

    
    orderByCategories();
  }, [clients,GetPaymentStatus,flats,orderByCategories]);

 
  const handleAutoComplete=(e,value)=>{
   
    if(value!==null){
      formik.setFieldValue('documentNumber',value)
   
      const autoCompleteForm=clientsData.find((client)=>client.documentNumber===value?.label || client.documentNumber===value )
   
     formik.setFieldValue('email',autoCompleteForm?.email)
     formik.setFieldValue('fullName',capitalize(autoCompleteForm?.firstName + ' ' + autoCompleteForm?.lastName))
     return 
    }
    formik.setFieldValue('documentNumber',{id:'',label:''})
    formik.setFieldValue('email','')
    formik.setFieldValue('fullName','')
    
  
  }



  useEffect(() => {
    
if(!showClientModal){
  const refetchClientsData=async ()=>{
    const res = await fetch(`${BASE_URL_CLIENTS_SERVICE}/api/Client`, {
      headers: { Authorization: token }
  })
  
  return await res.json()
  }
 refetchClientsData().then((data)=>{
setClientsData(()=>[...data])

  const optionsIdClients=data?.map((option,i)=>{
    return { id:i, label:option.documentNumber}
  })
  setIdOptions(()=>optionsIdClients)
   if(createdClientId!==null){
    
    const optionClient=optionsIdClients.find((client)=>client.label===createdClientId )
 
      const autoCompleteForm=data?.find((client)=>client.documentNumber===createdClientId )

      formik.setFieldValue('documentNumber',optionClient)
     formik.setFieldValue('email',autoCompleteForm?.email)
     formik.setFieldValue('fullName',capitalize(autoCompleteForm?.firstName + ' ' + autoCompleteForm?.lastName))
     return 
   }
   
 })


}
    
    
  }, [clients,showClientModal,createdClientId]);


  const formik = useFormik({
    initialValues: {
      initialDate: state.initialDate,
      endDate: state.endDate,
      documentNumber: state.documentNumber,
      documentType:state.documentType,
      fullName: state.fullName,
      totalOrder: state.totalOrder,
      discount: state.discount,
      discountType:state.discountType,
      wayToPay: state.wayToPay,
      changePayment:state.changePayment,
      cashPayment:state.cashPayment,
      cardPayment:state.cardPayment,
      paymentStatus:state.paymentStatus,
      tableNumber:state.tableNumber,
      invoiceSubTotal: state.invoiceSubTotal,
       totalWithDiscount:state.totalWithDiscount,
       totalFinal:state.totalFinal,
productIVA: state.productIVA,
invoiceTotal: state.invoiceTotal,
clientId:state.clientId,
email:state.email,
tables:state.tables

      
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

    const createClient = () => {


       

        const payload = {
          ...state,
            isAdd: state.isAdd,
            isEdit: state.isEdit,
            isDelete: state.isDelete,
            createClient: true
        }
        dispatch({ type: "createClient", payload: payload });
        //setOpen(false);
        setShowClientModal(true);
    }
   

const getOrdersById=async(id)=>{
    
    
        const a=await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order/${id}`, { headers: { Authorization: token } }).then((results) => {
        
            return  results.json();
        
       
      })
      .then((data) => {
        return data
      });
    
    return a
}

const getOrdersProducts=async(id)=>{
   
    
    const a=await fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/${id}`, { headers: { Authorization: token } }).then((results) => {
    
        return  results.json();
    
   
  })
  .then((data) => {
    return data
  }).catch((error)=>{
      console.log(error)
  })

return a
}


    const handleMultipleSelect= async (e,value)=>{
        formik.setFieldValue('totalWithDiscount',0)
        formik.setFieldValue('discount',0)
        formik.setFieldValue('tables',e.target.value)
       formik.setFieldValue('changePayment',0)
       formik.setFieldValue('cashPayment',0)
       setInputList([
       {
        ingredient: "",
        exists: "",
        unitValue: "",
        presentation: "",
        quantity: "",
        totalProduct: '',
        newUnitValue: "",
        cardType:'',
        voucher:''
      },
      ])
        if(e.target.value){
            const tablesData=e.target.value.map((table)=>{
                return newTables.find((tb)=>tb.id===table)
                
            })
       
            const tablesWithOrders=await Promise.all(
                tablesData.map( async (order)=>{
                  if(order.orderId!==undefined){
                    const a= await getOrdersById(order.orderId)

                    return {tableNumber:order.name,...a}
                  }else{
                    return
                  }
                    
                    
                })
            ).then((res)=>res)

            
            let totalToPay=[]

            const tablesWithProducts=await Promise.all(
                tablesWithOrders.map( async (order)=>{
                  
                  if(order!==undefined){
                    const items= await Promise.all(order.orderItems?.map(async (orderItem)=>{
                        
                      const products=await getOrdersProducts(orderItem.productId)
                   
                      products?.quantity=orderItem.quantity
                  
                      return {products}
                  }))

                totalToPay.push(order.total)
                return {order,orderItems:items}
                  }
                  else{
                    return
                  }
                  
                    
                  
                    
                })
                
            ).then((res)=>res)

            if(totalToPay.length>0){
            
                const finalValue=sum(totalToPay)
                formik.setFieldValue('totalOrder',finalValue)
                formik.setFieldValue('totalWithDiscount',finalValue)
            }else{
                formik.setFieldValue('totalOrder',0)
                formik.setFieldValue('totalWithDiscount',0)
            }
            
                
               
          if(tablesWithProducts.some((value)=>value===undefined)){
            setTablesData([])
            alertService.error('No se ha podido consumir la orden de la mesa deseada.')
          }else{
       
         
         tablesWithProducts.map((order)=>{
          let copy=[]
          order.orderItems.map((orderItem)=>{
          
            let exist=copy.find((orderIt)=>orderIt.products?.id===orderItem.products?.id)
            if(exist){
             
             exist.products.quantity++
            }else{
              copy.push(orderItem)
            }

          })
          order.orderItems=copy
       
         })
         
            setTablesData(tablesWithProducts)
          }
         

        }
        }
        


 
function isNumberKey(evt){
  
  let charCode = (evt.which) ? evt.which : evt.keyCode;
  if (charCode == 46 || charCode > 31 && (charCode < 48 || charCode > 57)){
      evt.preventDefault();
     
      return false;
  }
  return true;
}

const handleTotalWithDiscount=(value)=>{
  
  const total=formik.values.totalOrder
    const discount=value



  if(formik.values.discountType===0){
    
const decimal=discount/100
const result=total*decimal
const totalWithDiscountApply=total-result

return handleCurrencyChange(formik, 'totalWithDiscount', totalWithDiscountApply)
  }else if(formik.values.discountType===1){
 
    const totalWithDiscountApply=total-discount
    
    return handleCurrencyChange(formik, 'totalWithDiscount', totalWithDiscountApply)
  }
}


const handleDiscountValue=(val)=>{
 
  const value=val!==undefined?val:0

  if(formik.values.discountType===0 && value>50){
    handleTotalWithDiscount(value)
    return handleCurrencyChange(formik, 'discount', 50)
  }else if(formik.values.discountType===1 && value>formik.values.totalOrder/2){
    handleTotalWithDiscount(formik.values.totalOrder/2)
   return  handleCurrencyChange(formik, 'discount', formik.values.totalOrder/2)
  }else{
    handleTotalWithDiscount(value)
    return handleCurrencyChange(formik,'discount',value)
  }
  
  

}

const handleDiscountType=(value)=>{
  handleCurrencyChange(formik, 'discount', 0)
  handleCurrencyChange(formik, 'totalWithDiscount', 0)
  handleCurrencyChange(formik, 'discountType', Number(value.target.value))
}
let arrayTotal=[]

inputList.map((item)=>{
  arrayTotal.push(item.totalProduct)
})
if(arrayTotal.length>0){
  let cardsTotal=arrayTotal.reduce((a, b) => Number(a) + Number(b))
 



   let cardAndCash=Number(cardsTotal)+Number(formik.values.cashPayment)
  


    if(cardsTotal>formik.values.totalWithDiscount){
  
      errorMsj.active=true
      errorMsj.message='El pago en tarjetas no puede ser mayor al total a pagar'
      changePayment=0
      btnClass=false
    }else if(Number(cardsTotal)===formik.values.totalWithDiscount && Number(formik.values.cashPayment)>0){
      
      errorMsj.active=true
      errorMsj.message=cardsTotal +' ' + formik.values.totalWithDiscount
      formik.setFieldValue('cashPayment',0)
      btnClass=false
    }else if(Number(formik.values.cashPayment)>=formik.values.totalWithDiscount){
      changePayment=Number(formik.values.cashPayment)-formik.values.totalWithDiscount
      addCards=false
      btnClass =true
      checkCards=true
      errorMsj.active=false
      errorMsj.message='El pago en tarjetas no puede ser mayor al total a pagar'
    }else if(cardAndCash>=formik.values.totalWithDiscount){
      
      changePayment=cardAndCash-formik.values.totalWithDiscount
      btnClass =true
      errorMsj.active=false
     
    }
    
    else{
     btnClass =false
    }
   
   
  
 
}

const tableHasEmptyValues=(eachInput)=>{
  const objectValues=Object.values(eachInput)
 
  const valuesWithoutSpaces=objectValues.map((val)=>{
   
    if(val==='' || val===0 || val===undefined || typeof val==='object' || typeof val==='number'){
return val


    }else{
      
      val = val.replace(/\s/g, '');
      return val
    }
  })

   
 if(valuesWithoutSpaces.some(val => val === null || val === "" || val === undefined || val === " " || val === 0 || val === "00"|| val === "0" )){
  return true
 } else{
  return false
 }
  }


  const checkValidation=inputList.map((eachInput,i)=>{
  
   emptyValues.push(tableHasEmptyValues(eachInput))
    
  })
 
  const checkCardsForm=()=>{
    if(emptyValues.includes(true)  ){
     
     return false
    }else{
      return true
    }
  }
const checkForm=()=>{
  if(formik.values.fullName==='' ){
    return false
  }else{
    return true
  }
}

const handleCashclick=(e)=>{
 
  if(formik.values.cashPayment===0 ||formik.values.cashPayment==='0'  ){
    formik.setFieldValue('cashPayment','')
  }
  
}
const handleCashBlur=(e)=>{

  if(formik.values.cashPayment===''){
    formik.setFieldValue('cashPayment',0)
  }
  
}
    const billingFormItems = [
        {
          type: '',
          containerItems: [
              {
                  type: "paragraph",
                  value: "Completa los datos de la factura.",
                  order: 1,
                  className: "pl-10 mb-5 text-xs md:text-base",
              },
              {
                  type: 'button',
                  order: 2,
                  value: 'Nuevo cliente',
                  className: "bg-loginBtn hover:bg-loginBtnHover rounded h-10 text-white text-xs my-2 font-nexa shadow-lg		 md:text-sm text-center	mr-10 mb-5 p-2 cursor-pointer",
                  onClick: createClient,
                  visible:  true
              }
          ],
          order: 1,
          className: 'flex flex-row justify-between	items-center mt-2 mb-2',
      },
        {
            name: "billingForm",
            type: "horizontalForm",
            formItems: [
             
                
                {
                    name: "fullName",
                    type: "text",
                    order: 2,
                    labelText: "Nombre y apellido",
                    labelClassName: "inline w-4/12 mt-2",
                    inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                    inputClassName: "w-full",
                    controlClasses: 'w-full md:w-8/12',
                    minLength: 2,
                    maxLength: 30,
                    required: true,
                    readOnly: true,
                    helperText: { value: formik.errors.fullName },
                    error: { value: checkFieldValidation(formik.errors.fullName, formik.touched.fullName) },
                    value: { value: formik.values.fullName },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                },
                
                {
                  name: "documentNumber",
                  type: "inputAutoComplete",
                  order: 1,
                  labelText: "Número de Identificación",
                  labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5  inline-block md:w-6/12	",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                        inputWidth:'70%',
                  minLength: 2,
                  maxLength: 10,
                  required: true,
                options:idOptions,
                variant:'standard',
                  helperText: { value: formik.errors.documentNumber },
                
                  error: { value: checkFieldValidation(formik.errors.documentNumber, formik.touched.documentNumber) },
                  value: formik.values.documentNumber ,
                  onChange: (e, value) => handleAutoComplete(e,value) ,
                  onBlur:  (formik.handleBlur) ,
                },

                
                {
                  name: "discountType",
                  type: "radioButton",
                  order: 5,
                  labelText: "Descuento en:",
                  labelClassName: "inline w-4/12 mt-2",
                  inputContainerClassName: "w-6/12	",
                  inputClassName: "w-full",
                  controlClasses: 'w-full md:w-8/12',
                  minLength: 2,
                  maxLength: 10,
                  required: true,
                  readOnly: false,
                  row:true,
                  prefix:'$',
                  helperText: { value: formik.errors.discountType },
                  options:radioOptions,
                  error: { value: checkFieldValidation(formik.errors.discountType, formik.touched.discountType) },
                  value: formik.values.discountType,
                  onChange: (value) => handleDiscountType(value) ,
                  onBlur: { value: formik.handleBlur },
              },
              {
                name: "discount",
                type: "currency",
                order: 5,
                labelText: "Descuento",
                labelClassName: "inline w-4/12 mt-2",
                inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                inputClassName: "w-full",
                controlClasses: 'w-full md:w-8/12',
                minLength: 2,
                maxLength: formik.values.discountType===0?2:10,
                required: true,
                readOnly: false,
                prefix:formik.values.discountType===0?'%':'$',
                helperText: { value: formik.errors.discount },
                error: { value: checkFieldValidation(formik.errors.discount, formik.touched.discount) },
                value: { value: formik.values.discount },
                onChange: { value: (value) => handleDiscountValue(value) } ,
                onBlur: { value: formik.handleBlur },
            },
                  
             
               
                {
                  name: "clientDescription",
                  type: "description",
                  value: "Selecciona el medio de pago.",
                  className: "w-full mt-4 mb-4"
              },
                    {
                        name: "cashPayment",
                        type: "currencyMaterialUi",
                        order: 5,
                        labelText: "Efectivo",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                        options:paymentMethods,
                        minLength: 2,
                        maxLength: 20,
                        required: true,
                        readOnly: false,
                        helperText: { value: formik.errors.cashPayment },
                        error: { value: checkFieldValidation(formik.errors.discount, formik.touched.cashPayment) },
                        value:{ value: formik.values.cashPayment} ,
                        onClick:(e)=>handleCashclick(e),
                        onChange: { value: (value) => {
                         
                          if(value===undefined ){
                           return formik.setFieldValue('cashPayment',0)
                          }else{
                            formik.setFieldValue('cashPayment',value)
                          }
                           }},
                         
                        onBlur:(e)=>handleCashBlur(e),
                    },
                    {
                      name: "totalOrder",
                      type: "currencyMaterialUi",
                      order: 5,
                      labelText: "Subtotal",
                      labelClassName: "inline w-4/12 mt-2",
                      inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                      inputClassName: "w-full",
                      controlClasses: 'w-full md:w-8/12',
                      minLength: 2,
                      maxLength: 10,
                      required: true,
                      readOnly: true,
                      helperText: { value: formik.errors.totalOrder },
                      error: { value: checkFieldValidation(formik.errors.totalOrder, formik.touched.totalOrder) },
                      value: { value: formik.values.totalOrder },
                      onChange: { value: formik.handleChange },
                      onBlur: { value: formik.handleBlur },
                  },
                  {
                    name: "changePayment",
                    type: "currencyMaterialUi",
                    order: 5,
                    labelText: "Cambio",
                    labelClassName: "inline w-4/12 mt-2",
                    inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                    inputClassName: "w-full",
                    controlClasses: 'w-full md:w-8/12',
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: true,
                    helperText: { value: formik.errors.changePayment },
                    error: { value: checkFieldValidation(formik.errors.changePayment, formik.touched.changePayment) },
                    value: { value: changePayment},
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                },
                {
                  name: "totalWithDiscount",
                  type: "currencyMaterialUi",
                  order: 5,
                  labelText: "Total a pagar",
                  labelClassName: "inline w-4/12 mt-2",
                  inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                  inputClassName: "w-full",
                  controlClasses: 'w-full md:w-8/12',
                  minLength: 2,
                  maxLength: 10,
                  required: true,
                  readOnly: true,
                  helperText: { value: formik.errors.totalWithDiscount },
                  error: { value: checkFieldValidation(formik.errors.totalWithDiscount, formik.touched.totalWithDiscount) },
                  value: { value: formik.values.discount===0?formik.values.totalOrder:formik.values.totalWithDiscount},
                  onChange: { value: formik.handleChange },
                  //onBlur: { value: formik.handleBlur },
              },
           
               
              ]
        },
       
    ]
    const stepTwoItems= [{
      name: "paymentForm",
      type: "horizontalForm",
      formItems: [
        {
          name: "clientDescription",
          type: "description",
          value: "Selecciona las mesas que deseas pagar.",
          className: "w-full"
      },
          {
            name: "tables",
            type: "selectMultiple",
            order: 5,
            labelText: loadingGetFlats?'Cargando...':"Mesas a Pagar",
            labelClassName: "inline w-4/12 mt-2" ,
            inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
            inputClassName: "w-full pt-2",
            controlClasses: 'w-full md:w-8/12',
            minLength: 2,
            maxLength: 10,
            previewMessage:'Selecciona las mesas a pagar',
            defaultPreviewMessage:'No hay mesas a pagar',
            required: true,
            readOnly: loadingGetFlats?true:false,
            options:busyTables,
            helperText: { value: formik.errors.tables },
            error: { value: checkFieldValidation(formik.errors.tables, formik.touched.tables) },
            value: formik.values.tables,
            onChange: (e, value) => handleMultipleSelect(e,value) ,
            onBlur: { value: formik.handleBlur },
            handleId: true
        },
     
          
      ]
    },
    
    ]
    
    const handleClean = () => {
      //setIngredientsSelected([])
      //setSalesPrice(0)
    }


     // handle click event of the Remove button
  const handleRemoveClick = (index) => {
    const list = [...inputList];
    list.splice(index, 1);
    setInputList(list);
  };
  
  // handle click event of the Add button
  const handleAddClick = () => {

  

    setInputList([
      ...inputList,
      {
        ingredient: "",
        exists: "",
        unitValue: "",
        presentation: "",
        quantity: "",
        totalProduct: '',
        newUnitValue: "",
        cardType:'',
        voucher:''
      },
    ]);
  };

const showAddClick=(i)=>{


if(inputList.length - 1 === i && inputList[i].voucher?.length>=4 && inputList[i].totalProduct>0 && inputList[i].cardType!==''  ){
 
 if(handleCardPaymentWithoutSign(totalPurchase)>=formik.values.totalOrder){
  checkCards=true
  return (
    <button onClick={handleAddClick}  className="mr10 pointer-events-none">
      <AddCircleIcon color="success"  style={{opacity:'20%'}} />
    </button>
    
  )
}else{
  checkCards=true
  return (
    <button onClick={handleAddClick}>
      <AddCircleIcon color="success" />
    </button>
    
  )
}

}else{
  return (
    <button onClick={handleAddClick}  className="mr10 pointer-events-none">
      <AddCircleIcon color="success"  style={{opacity:'20%'}} />
    </button>
    
  )
}
}

  const showRemoveClick=(i)=>{
if(inputList.length !== 1 && inputList[i].voucher===''){
    return(
    <button
      className="mr10"
      onClick={() => handleRemoveClick(i)}
    >
      <RemoveCircleIcon color="error" />
    </button>
  )
}else{
  return(
    <button
      className="mr10 pointer-events-none"
      onClick={() => handleRemoveClick(i)}
    >
      <RemoveCircleIcon color="error" style={{opacity:'20%'}}/>
    </button>
  )
}
  }
  const handleInputChange = (e, index, value) => {
  
   
    let finalValue = e.target.value
    let name = e.target.name === undefined ? "ingredient" : e.target.name;

    //if(name==='totalProduct'){
      //finalValue = finalValue.split('.').join("");
     
      //finalValue= finalValue.substring(1);
     
    //}
 
    
    const list = [...inputList];

    list[index][name] = finalValue;
    setInputList(list);
   {/* if (list[index]["ingredient"] !== "") {
      const ingredientData = ingredients?.find(
        (ingredient) => ingredient.id === list[index]["ingredient"]?.id
      );
      if (ingredientData) {
        
          const formattedQuantity = formatValue({
            value: ingredientData?.quantity.toString(),
            groupSeparator: '.',
            decimalSeparator: ',',
            fixedDecimalLength:2
          });
          const formattedCost = formatValue({
            value: ingredientData?.cost.toString(),
            groupSeparator: '.',
            decimalSeparator: ',',
            prefix:'$'
          });
       
        

        list[index]["exists"] = formattedQuantity;
        list[index]["unitValue"] =formattedCost;
        list[index]["presentation"] = ingredientData?.presentation;
        
        
      } else {
        list[index]["exists"] = "";
        list[index]["unitValue"] = "";
        list[index]["presentation"] = "";
        list[index]["quantity"] = "";
        list[index]["totalProduct"] = 0;
      }
    } else {
      list[index]["exists"] = "";
    }*/}
  };

  const handleCardPayment=(totalPurchase)=>{

  
    let cardsTotal=totalPurchase.reduce((a, b) => Number(a) + Number(b))
   
   
    return currencyFormatter.format(cardsTotal)
  
  
}
const handleCardPaymentWithoutSign=(totalPurchase)=>{

  
  let cardsTotal=totalPurchase.reduce((a, b) => Number(a) + Number(b))
 
 
  return Number(cardsTotal)


}

const handleCreateBill=async()=>{
  let paymentMediums=[]
  let credits=[]
const orderIds=tablesData.map(tableData=>tableData.order.id)  

const {id}=clientsData.find(clientData=>clientData.documentNumber===formik.values.documentNumber?.label)


  inputList.map((eachCard)=>{
    if(eachCard.cardType==='Debito'){

      paymentMediums.push({type:1,value:Number(eachCard.totalProduct),paymentDate:new Date,estimatedDate:new Date,vaucher:eachCard.voucher})
    }else if(eachCard.cardType==='Credito'){
      paymentMediums.push({type:2,value:Number(eachCard.totalProduct),paymentDate:new Date,estimatedDate:new Date,vaucher:eachCard.voucher})
    }else{
      return
    }
  })
if(formik.values.cashPayment>0){
  paymentMediums.push({type:0,value:Number(formik.values.cashPayment),vaucher:'',date:new Date})
}

const bill={
  invoiceSubTotal:(formik.values.totalOrder),
  
  productIVA:formik.values.discount,
  discountType:formik.values.discountType,
  discount:formik.values.discount,
  invoiceTotal:(formik.values.totalWithDiscount>0?formik.values.totalWithDiscount:formik.values.totalOrder),
orderIds,
  
  date:new Date,

  clientId:id,
  paymentStatus:1,
  //paymentMediums:[
    //cash:formik.values.cashPayment>0?[{value:Number(formik.values.cashPayment),date:new Date}]:[],
    //debits,
    //credits
  //],
  paymentMediums,
  
  
  bill:{
    
    invoiceSubTotal:(formik.values.totalWithDiscount>0?formik.values.totalWithDiscount:formik.values.totalOrder),
    total:formik.values.totalWithDiscount,
    productIVA:formik.values.discount,
    discountType:formik.values.discountType,
    discount:formik.values.totalWithDiscount,
    invoiceTotal:(formik.values.totalWithDiscount>0?formik.values.totalWithDiscount:formik.values.totalOrder),
    date:new Date,
    client:{
      id:id,
    }

   
  }
}
const resetForms={
  formik,
  setInputList
}
  createBill(bill,resetForms).then(()=>refetch())
  setTablesData([])
}

if (state.createClient) {
  
  modalComponent = (
    <Modal
    center
      open={showClientModal}
      onClose={()=>{setShowClientModal(false)
        setCreatedClientId(null)
      }}
      styles={{ modal: { padding: 30, margin: 0, } }}
      classNames={{
        modal: "w-screen font-nexa rounded",
      }}
    >
<ClientComponent setShowClientModal={setShowClientModal} setCreatedClientId={setCreatedClientId}></ClientComponent>
    </Modal>
  );
}


    return (
        <>
            <Head>
                <title>{companyName}-{createBillTitle}</title>
            </Head>
            <LayoutMain>
           { !isMobile?<div 
           //className=" container mx-auto h-full overflow-y-auto  md:pb-0 pt-14  "
           className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
           >
               
                <div className={isSm?"relative h-full select-none    grid grid-cols-2":"flex flex-col pl-8 pr-8"}>
                  
                {modalComponent}
                    <div className='pt-4'>
                    <div className='mb-4 cursor-pointer'>
                    <ArrowBackIcon
            //className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={() => Router.push("/billing")}
          >
            
          </ArrowBackIcon>
                      </div>
                    <Container items={
              
              stepTwoItems 
              
             
         
     }></Container>
     <OrderItemsBilling orders={tablesData} >

     </OrderItemsBilling>
                    </div>
                    {tablesData.length>0?<div className='p-12 pt-8'>

                        <Container items={
              
                   billingFormItems 
                   
                  
              
          }
          
          >
            
          </Container>
          <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Typography>Agregar tarjetas</Typography>
        </AccordionSummary>
        <AccordionDetails className={`flex items-center justify-center ${addCards?'':'pointer-events-none opacity-60'}`}>
        <div className="border">
        <div className="grid grid-cols-4	" >
          <div className=" h-10 text-center flex items-center justify-center ">
            Tipo de tarjeta 
          </div>
          <div className=" h-10 text-center flex items-center justify-center ">
            Ultimos 4 digitos voucher
          </div>
          <div className=" h-10 text-center flex items-center justify-center ">
            Valor a pagar
          </div>
          <div className=" h-10 text-center flex items-center justify-center ">
            {" "}
            Acciones
          </div>
        </div>
        <div>
          {inputList.map((x, i) => {
            totalPurchase.push(x.totalProduct);
          
          
            return (
              <div className="grid grid-cols-4 border" key={i}>
               <InputSelect 
              name= "cardType"
              type="select"
              
              //labelText= "Tipo de tarjeta"
              controlClasses= "w-full h-full"
              labelClassName= "h-full"
              inputContainerClassName= "h-full "
              inputClassName= "  w-full h-full "
              minLength= {2}
              maxLength= {10}
              required= {true}
              readOnly= {false}
              onChange={(e, value) => handleInputChange(e, i, value)}
              options= {paymentMethods}
              value= {x.cardType}
              
            >
               </InputSelect>
                <input
                  className="text-center  border"
                  name="voucher"
                  placeholder="Voucher"
                  maxLength={4}
                  readOnly={false}
                  value={x.voucher}
                  onKeyPress={isNumberKey}
                  onChange={(e) => handleInputChange(e, i,null)}
                />
                <NumberFormat
  customInput={TextField}
  allowNegative={false}
  name="totalProduct"
 
  thousandSeparator='.'
  decimalSeparator=","
  prefix="$"
  inputProps={{maxLength:20}}
  onValueChange={(value,name) =>{ 
                   
    const e={target:{
      value:value.value,
      name:'totalProduct',

    }}
    handleInputChange(e,i)}}
    value={x.totalProduct}
  
  variant="outlined"
/>
                 {/*<CurrencyInput
                prefix="$"
                intlConfig={{ locale: 'es-CO'}}
                  className="text-center  border"
                  name="totalProduct"
                  type="text"
                  placeholder="Total"
                  
                  maxLength={15}
                  pattern="[0-9]+"
                  decimalSeparator="," 
                            groupSeparator="."
                  value={x.totalProduct}
                  onKeyPress={isNumberKey}
                  //onChange={(e) => handleInputChange(e, i)}
                  onValueChange={(value,name) =>{ 
                    
                    const e={target:{
                      value:value!==undefined?value:'0',
                      name:name,

                    }}
                    handleInputChange(e,i)}}
                  />*/}
               
               
                <div
                  className="flex flex-row justify-around items-center"
                  //style={{ width: 175 }}
                >
                  
                 {showAddClick(i)}
                   {showRemoveClick(i)}
                </div>
              </div>
            );
          })}
        </div>
       
        <div className="grid grid-cols-4 border-b border-gray-200	">
          
          <div className="text-center h-10 flex flex-col items-center justify-center">Subtotal</div>
          <div></div>
          <div className="text-center flex flex-col items-center justify-center bg-gray-100 overflow-hidden">
          {handleCardPayment(totalPurchase)}
          </div>
          

        </div>
      
      </div>
        </AccordionDetails>
      </Accordion>
                
      <section className="flex flex-col items-center justify-center w-full">
      <p className='text-red-400 mt-4'>{errorMsj.active?errorMsj.message:null}</p>
        <div className="flex justify-center w-96	pl-4 pb-4 pr-4	 ">
   
          <button
            className={btnClass && checkForm() && checkCards?btnActive:btnDisabled}
          onClick={() =>handleCreateBill()}
          >
            Aceptar
          </button>
        </div>
  
      </section>
                    </div>:null}
                    
                   
                </div>
                </div>:<InvalidView></InvalidView>}
            </LayoutMain>
        </>
    )
}

export default CreateBilling


