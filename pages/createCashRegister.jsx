import React, { useState, useRef,useEffect } from "react";

import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import InputDate from "../components/Form/InputDate";
import InputSelect from "../components/Form/InputSelect";
import MenuItem from "@mui/material/MenuItem";
import Modal from "react-responsive-modal";
import Router from "next/router";
import { BASE_URL_ARCHING_SERVICE, BASE_URL_PURCHASES_SERVICE, companyName, newCashRegisterTitle } from "../config/variables";
import { useCookie } from "../hooks/useStorage";
import CurrencyInput from 'react-currency-input-field';
import { formatValue } from 'react-currency-input-field';
import { capitalize,parseCookie} from "../utils/commonFunctions";
import { InputAdornment } from '@mui/material';
import { alertService } from "../service/AlertService";
import currencyFormatter from "../utils/formats/currencies/col";
import Head from "next/head";
import LayoutMain from "../components/layouts/LayoutMain";
import InvalidView from "../components/InvalidView/InvalidView";
import useMediaQuery from "../hooks/useMediaQuery";
import NumberFormat from "react-number-format";


const CreateCashRegister = () => {



  const ingredients = []
  const providers =[]
  const ingredientsList = ingredients?.map((ingredient) => {
    return { label: capitalize(ingredient.name), id: ingredient.id };
  });

  const providersList = providers?.map((provider) => {
    return { label: provider.nit, id: provider.id };
  });
  const providersNames = providers?.map((provider) => {
    return { label: capitalize(provider.nameCompany), id: provider.id };
  });

  const paymentMethods = [
    { label: "Efectivo", id: 0 },
    { label: "Crédito", id: 1 },
  ];

  const invoiceStatus = [
    { label: "Pago", id: 0 },
    { label: "Por pagar", id: 1 },
  ];

  const dues=[
    { label: "1 cuota", id: 1 },
    { label: "2 cuotas", id:  2},
    { label: "3 cuotas", id: 3 },
  ]

  const [token] = useCookie({ key: 'goin-token' })
  const [userId] = useCookie({ key: "goin-userId" });
  const [totalValue, setTotalValue] = useState(0);
  const [showDates, setShowDates] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const isSm = useMediaQuery(' (min-width: 640px)');
  const isMd = useMediaQuery(' (max-width: 768px)');
  const [showConfirmPurchase, setShowConfirmPurchase] = useState(false);
  const [inputList, setInputList] = useState([
    {
      ingredient: "",
      exists: "",
      unitValue: "",
      presentation: "",
      quantity: "",
      totalProduct: 0,
      newUnitValue: "",
    },
  ]);
  const [purchaseForm, setPurchaseForm] = useState({
    nit: { label: "", id: "" },
    nameCompany: { label: "", id: "" },
    paymentMethod: "",
    purchaseDate: "",
    paymentDate: "",
    invoiceNumber: "",
    invoiceStatus: "",
    vat:'',
    dues:1,
    total:0
  });
  const ref0 = useRef();
  const ref1 = useRef();
  let totalPurchase = [];
  let modalContent;
  // handle input change
 
  const fetchTodayArchings=async ()=>{
 await  fetch(`${BASE_URL_ARCHING_SERVICE}/api/Arching/GetViewArchingAsync`, {headers: { Authorization: token }})
      .then(res => res.json())
      .then( 
          (result) => { 
          
            setPurchaseForm({
              paymentMethod: result.totalSales,
    purchaseDate: result.totalShift,
    paymentDate: result.start,
    vat:result.end,
    invoiceNumber: result.totalCash,
    invoiceStatus: result.totalVaucher,
            })
            //setCategories(result);
      },
      (error) => {
        //setError(error);
      }).catch((err)=>console.log(err))
}

useEffect(() => {
  
  fetchTodayArchings()
  
}, [])



  const handleInputChange = (e, index, value) => {
   
    let finalValue = value === undefined ? e.target.value : value;
    let name = e.target.name === undefined ? "ingredient" : e.target.name;

    //if(name==='totalProduct'){
      //finalValue = finalValue.split('.').join("");
     
      //finalValue= finalValue.substring(1);
     
    //}
 
    
    const list = [...inputList];

    list[index][name] = finalValue;
    setInputList(list);
    if (list[index]["ingredient"] !== "") {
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
    }
  };

  const handleForm = (e, value) => {
  
    let finalValue = value === undefined ? e.target.value : value;
    let name = e.target?.name ? e.target.name : e;

    const purchaseFormCopy = { ...purchaseForm };

    purchaseFormCopy[name] = finalValue;
    setPurchaseForm(purchaseFormCopy);
   
    if(name==='nit'){
      const ingredientData = providers?.find(
        (provider) =>
          provider.id===purchaseFormCopy["nit"]?.id
      );
      

      if (ingredientData) {
        purchaseFormCopy["nit"] = {
          label: ingredientData?.nit,
          id: ingredientData?.id,
        };
        purchaseFormCopy["nameCompany"] = {label:ingredientData?.nameCompany,id:ingredientData?.id};
      } else {
        purchaseFormCopy["nit"] = { label: "", id: "" };
        purchaseFormCopy["nameCompany"] = "";
        purchaseFormCopy["invoiceNumber"] = "";
      
    }
    }
    if(name==='nameCompany'){
      const ingredientData = providers?.find(
        (provider) =>
          provider.id===purchaseFormCopy["nameCompany"]?.id
      );
      

      if (ingredientData) {
        purchaseFormCopy["nit"] = {
          label: ingredientData?.nit,
          id: ingredientData?.id,
        };
        purchaseFormCopy["nameCompany"] = {label:ingredientData?.nameCompany,id:ingredientData?.id};
      } else {
        purchaseFormCopy["nit"] = { label: "", id: "" };
        purchaseFormCopy["nameCompany"] = "";
        purchaseFormCopy["invoiceNumber"] = "";
      
    }
    }
      
  };

  let btnClass;


  const checkValidation=inputList.map((eachInput,i)=>{
  
    if (
    
      purchaseForm.invoiceNumber!=="" &&
      
    purchaseForm.invoiceStatus!=="" &&
    purchaseForm.vat!=='' &&
      Number(eachInput.totalProduct)>-1
    ) {
      
      btnClass =
        "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm";
    } else {
      btnClass =
        "pointer-events-none	opacity-50 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm";
    }
  })

  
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
        totalProduct: 0,
        newUnitValue: "",
      },
    ]);
  };

let paymentForm
if(
  purchaseForm.paymentMethod===0
){
  
    
     paymentForm= <>
     <label>
        Fecha de compra:
        <InputDate format='dd/MM/yyyy' inputVariant="outlined" value={purchaseForm.purchaseDate!=''?purchaseForm.purchaseDate:new Date} onChange={(value)=>{
        
          
          const e={target:{value:value,
            name:'purchaseDate'
          }}
          handleForm(e)}}></InputDate>
      </label>
      <label>
        Fecha de pago:
        <InputDate format='dd/MM/yyyy'  inputVariant="outlined" value={purchaseForm.paymentDate!=''?purchaseForm.paymentDate:new Date} onChange={(value)=>{
          const e={target:{value:value,
            name:'paymentDate'
          }}
          handleForm(e)}}></InputDate>
      </label></>
 
}else if(
  purchaseForm.paymentMethod===1
){
  paymentForm=<>
  

 
  <label className="flex flex-col mt-4">
   Número de cuotas:
   <TextField
            id="outlined-select-currency"
            select
            
            defaultValue={1}
            value={purchaseForm.dues}
            name="dues"
            onChange={(e) => handleForm(e)}
            sx={{ width: 200 ,marginTop:1}}
          >
            {dues.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
   </label>
 
   <div className="mt-5">
  <div className="grid grid-cols-3" id="bg-goin">
    <div className=" h-10 text-center flex items-center justify-center text-white w-40">
      Cuotas
    </div>
    <div className=" h-10 text-center flex items-center justify-center text-white w-40">
      Monto
    </div>
    <div className=" h-10 text-center flex items-center justify-center text-white w-40">
      Fecha de pago
    </div>
    
  </div>
  
  </div>
  <div>

 
   {[...Array(purchaseForm.dues)].map((due,i)=>{
     const actualDue=i+1
     const rounded=Number(purchaseForm.total/purchaseForm.dues)
     const roundNumber=(Math.round(rounded/ 10) * 10)
      const formattedCost = formatValue({
        value: Number(purchaseForm.total/purchaseForm.dues).toFixed(),
        groupSeparator: '.',
        decimalSeparator: ',',
        prefix:'$'
      });
      
return (
  <div className="grid grid-cols-3 border">
    <div className="w-40 border-l border-r flex  items-center justify-center">
    <h2 className="text-center  ">Cuota {actualDue}</h2>
    </div>
    <div className="w-40 border-l border-r flex  items-center justify-center">
                <h2 className="text-center  ">{formattedCost}</h2>
                </div>
    <div className="w-40 border-l border-r">
    <InputDate format='dd/MM/yyyy' disableFuture={false} value={new Date(new Date().setMonth(new Date().getMonth()+actualDue))} maxDate={new Date(new Date().setFullYear(new Date().getFullYear() + 1))} onChange={(e)=>{}}></InputDate>
    </div>
                </div>
)
   })}
   <div className="grid grid-cols-3	border">
         
          <div className="text-center h-10 flex flex-col items-center justify-center">Total a pagar:</div>
          <div className="text-center flex flex-col items-center justify-center bg-gray-100 overflow-hidden">
            {
               currencyFormatter.format(purchaseForm.total) 
              }
          </div>
          <div></div>
       
         
    

         
        </div>
    </div>
   </>
}
const cleanForm=()=>{
  setInputList([
    {
      ingredient: "",
      exists: "",
      unitValue: "",
      presentation: "",
      quantity: "",
      totalProduct: 0,
      newUnitValue: "",
    },
  ])
  fetchTodayArchings()
}
const createPurchase=async ()=>{
  
  
  const difference=inputList.map((items)=>{
    
    return {difference:Number(items.totalProduct)
     
    }
  })

  //const purchaseFinal={
    //providerId:purchaseForm.nit.id,
  //purchaseItems:purchaseItems,
  //total:Number(purchaseForm.total),

      //isPaid: purchaseForm.invoiceStatus===0?true:false,
    //}
  
  try{
    const res = await fetch(
      `${BASE_URL_ARCHING_SERVICE}/api/Arching`,
      {
        body: JSON.stringify({difference:difference[0].difference,employeeId:userId}),
        headers: {
          'accept': '*/*',
          'Content-Type': 'application/json-patch+json',
          Authorization: token
        },
        method: 'POST'
      }
    )
    if (res.status===201 || res.status===200 || res.status===204 ) {
      alertService.success('Arqueo realizado correctamente.')
      setShowConfirmPurchase(false);
cleanForm()
  }else{
       res.text().then(text => {
        
          alertService.error(text)
          setShowConfirmPurchase(false);
          cleanForm()})
  }
   
  }catch(error){
    console.log(error)
    alertService.error('No se ha podido realizar el arqueo correctamente.')
   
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

  return (
    <>
     <Head>
          <title>
              {companyName}-{newCashRegisterTitle}
          </title>
      </Head>
      <LayoutMain>
         {isSm? <div className="container mx-auto h-full overflow-y-auto  md: pt-14 pl-4 pr-4">
              <div className="border-b">

              <h1 className="text-xl">CIERRE DE CAJA</h1>
              </div>
      
<div className="h-1/2	flex flex-col items-center justify-center">
      <div className="border w-full">
        <div className="grid grid-cols-7	" id="bg-goin">
          <div className=" h-10 text-center flex items-center justify-center text-white">
            <p className="w-full md:text-xs">Total día</p>
            <div className="border-r-2 border-gray-100 h-6"></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white"> 
          <p className="w-full md:text-xs">Total turno</p>
          <div className="border-r-2 border-gray-100 h-6"></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
          <p className="w-full md:text-xs">Efectivo</p>
          <div className="border-r-2 border-gray-100 h-6"></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
          <p className="w-full md:text-xs">Crédito/Débito</p>
          <div className="border-r-2 border-gray-100 h-6"></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
          <p className="w-full md:text-xs">Diferencia</p>
          <div className="border-r-2 border-gray-100 h-6"></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
          <p className="w-full md:text-xs">Hora inicio</p>
          <div className="border-r-2 border-gray-100 h-6"></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white md:text-xs">
          Hora fin
          </div>
          
        </div>
        <div>
          {inputList.map((x, i) => {
            totalPurchase.push(x.totalProduct);
          
            if(totalPurchase.length>0){
                const value= totalPurchase.reduce((a, b) => Number(a) + Number(b))
                              purchaseForm.total=value
                                      } 
            return (
              <div className="grid grid-cols-7 border" key={i}>
               <input
                  className="text-center bg-gray-100 border  md:text-xs"
                  name="exists"
                  placeholder="Total día"
                  readOnly={true}
                  value={currencyFormatter.format(purchaseForm.paymentMethod)}
                 
                  onChange={(e) => handleInputChange(e, i)}
                />
                <input
                  className="text-center bg-gray-100 border md:text-xs"
                  name="exists"
                  placeholder="Total turno"
                  readOnly={true}
                  value={currencyFormatter.format(purchaseForm.purchaseDate)}
                
                  onChange={(e) => handleInputChange(e, i)}
                />
                <input
                  className="text-center bg-gray-100 border md:text-xs"
                  name="unitValue"
                  placeholder="Efectivo"
                  readOnly={true}
                  value={currencyFormatter.format(purchaseForm.invoiceNumber)}
                  onChange={(e) => handleInputChange(e, i)}
                />
                <input
                  className="text-center bg-gray-100 border md:text-xs"
                  name="presentation"
                  placeholder="Crédito/Débito "
                  readOnly={true}
                  value={currencyFormatter.format(purchaseForm.invoiceStatus)}
                  onChange={(e) => handleInputChange(e, i)}
                />
                  <NumberFormat
  customInput={TextField}
  allowNegative={false}
  allowLeadingZeros={false}
  name="totalProduct"
 className="h-full"
  thousandSeparator='.'
  decimalSeparator=","
  prefix="$"
  sx={{height:'100%'}}
  inputProps={{maxLength:20}}
  onClick={(e)=>{
    const list = [...inputList];

   
    
    if(list[i].totalProduct===0|| list[i].totalProduct==='0'){
      list[i].totalProduct=''
      setInputList(list);
    }
    
  }}
  onBlur={(e)=>{
    const list = [...inputList];

   
    
    if(list[i].totalProduct===''){
      list[i].totalProduct='0'
      setInputList(list);
    }
    
  }}
  onValueChange={(value,name) =>{ 
                  
    const e={target:{
      value:value.value,
      name:'totalProduct',

    }}
    handleInputChange(e,i)}}
    value={x.totalProduct}
  
  variant="outlined"
/>
               {/* <CurrencyInput
                prefix="$"
                intlConfig={{ locale: 'es-CO'}}
                  className="text-center  border  md:text-xs"
                  name="totalProduct"
                  type="text"
                  placeholder="Diferencia"
                  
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
                <input
                  className="text-center bg-gray-100 border "
                  style={{fontSize:isMd?'x-small':'small'}}
                  name="totalProduct"
                  type="text"
                  placeholder="Hora inicio"
                  maxLength={15}
                  pattern="[0-9]+"
                  readOnly={true}
                  value={ new Intl.DateTimeFormat('es-CO',{ timeStyle: "short",
                  dateStyle: "short"}).format(new Date(purchaseForm.paymentDate?purchaseForm.paymentDate:new Date()))}
                  onKeyPress={isNumberKey}
                  onChange={(e) => handleInputChange(e, i)}
                />
                <input
                  className="text-center bg-gray-100 border "
                  style={{fontSize:isMd?'x-small':'small'}}
                  name="newUnitValue"
                  placeholder="Hora fin"
                  readOnly={true}
                  value={ new Intl.DateTimeFormat('es-CO',{ timeStyle: "short",
            dateStyle: "short"}).format(new Date(purchaseForm.vat?purchaseForm.vat:new Date()))}
                  onChange={(e) => handleInputChange(e, i)}
                />
                
              </div>
            );
          })}
        </div>
       
      </div>
      </div>
      <section className="flex justify-center w-full">
        <div className="flex justify-between 	p-4	 md:w-1/2	lg:w-1/4			  ">
          <button
            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={() => Router.push("/cashRegister")}
          >
            Regresar
          </button>
          <button
            className={btnClass}
            onClick={() =>createPurchase()}
          >
            Aceptar
          </button>
        </div>
      </section>

      {showModal ? (
        <Modal
        center
          open={showModal}
          onClose={() => setShowModal(false)}
          styles={{ modal: { padding: 0, margin: 0, } }}
          classNames={{
            modal: "w-screen font-nexa rounded",
          }}
        ><>
        <div className="flex justify-center w-full">
        <h2 className="ml-2 mr-2 mt-10	 text-xl font-nexa border-b		border-gray-300  ">  Medios de pago
        </h2>
        </div>
        
      
      
        <div
          className="relative min-w-full text-right h-10"
          style={{ lineHeight: "5rem" }}
        ></div>
        <div className="flex flex-col items-center justify-center	font-normal mb-6  md: mb-2 	">
       <div>
         
       </div>
        <label className="flex flex-col">
        Método de pago:
          <TextField
            id="outlined-select-currency"
            select
           
            defaultValue={1}
            value={purchaseForm.paymentMethod}
            name="paymentMethod"
            onChange={(e) => handleForm(e)}
            sx={{ width: 200 ,marginTop:1}}
          >
            {paymentMethods.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </label>
        {paymentForm}
        </div>
        <div className="flex flex-row items-center justify-end pr-8 pb-4">
        <button   className= "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm" onClick={() =>{ setShowModal(false) 
          
          setShowConfirmPurchase(true)}}>Guardar</button>
        </div>
     
        </></Modal>
      ) : null}

      {showConfirmPurchase ? (
        <Modal
        center
          open={showConfirmPurchase}
          onClose={() => setShowConfirmPurchase(false)}
          styles={{ modal: { padding: 0, margin: 0 } }}
          classNames={{
            modal: "w-screen font-nexa rounded",
          }}
        >
          <>
          <div className="flex justify-center w-full">
          <h2 className="ml-2 mr-2 mt-10	 text-xl font-nexa border-b		border-gray-300  ">  ¿Estas seguro de realizar esta compra?
          </h2>
          </div>
          
        
        
          <div
            className="relative min-w-full text-right h-10"
            style={{ lineHeight: "5rem" }}
          ></div>
          <div className="flex flex-col items-center justify-center	font-normal mb-6  md: mb-2 	">
           <p>Una vez realizada la compra, los cambios no podran deshacerse.</p>

           <div className="flex justify-center w-full">
        <div className="flex justify-between w-96	p-4	">
          <button
            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={() =>setShowConfirmPurchase(false) }
          >
            Cancelar
          </button>
          <button
            className= "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={createPurchase}
          >
            Aceptar
          </button>
        </div>
      </div>
          </div>
          </>
        </Modal>
      ) : null}
      </div>:<InvalidView></InvalidView>}
      </LayoutMain>
    </>
  );
};
export default CreateCashRegister;

