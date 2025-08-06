import React, { useState, useRef } from "react";
import InputAutoComplete from "../Form/InputAutocomplete";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import currencyFormatter from "../../utils/formats/currencies/col";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import InputDate from "../Form/InputDate";
import InputSelect from "../Form/InputSelect";
import MenuItem from "@mui/material/MenuItem";
import Modal from "react-responsive-modal";
import Router from "next/router";
import { BASE_URL_PURCHASES_SERVICE } from "../../config/variables";
import { useCookie } from '../../hooks/useStorage';
import CurrencyInput from 'react-currency-input-field';
import { formatValue } from 'react-currency-input-field';
import { capitalize } from "../../utils/commonFunctions";
import { InputAdornment } from '@mui/material';
import { alertService } from "../../service/AlertService";
import NumberFormat from 'react-number-format';



const TableForm = (props) => {
  
  const ingredients = props.items.length > 0 ? props.items[0] : props.items;
  const providers = props.items.length > 0 ? props.items[1] : props.items;
  const ingredientsList = ingredients.map((ingredient) => {
    return { label: capitalize(ingredient.name), id: ingredient.id };
  });

  const providersList = providers.map((provider) => {
    return { label: provider.nit, id: provider.id };
  });
  const providersNames = providers.map((provider) => {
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
  const [totalValue, setTotalValue] = useState(0);
  const [showDates, setShowDates] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmPurchase, setShowConfirmPurchase] = useState(false);
  const [inputList, setInputList] = useState([
    {
      ingredient: "",
      exists: "",
      unitValue: "",
      presentation: "",
      quantity: "",
      totalProduct: '',
    
    },
  ]);
  const [purchaseForm, setPurchaseForm] = useState({
    nit: { label: "", id: "" },
    nameCompany: { label: "", id: "" },
    paymentMethod: "",
    
    invoiceNumber: "",
    invoiceStatus: "",
    vat:'',
    dues:1,
    total:0
  });

  const [cashBuy, setCashBuy] = useState( {
    value: 0,
    purchaseDate: new Date,
    paymentDate: new Date,
    date: new Date,
   
  });

  const [cardBuy, setcardBuy] = useState({
    estimatedDate: '',
    value: 0,
    paymentDate:new Date(new Date().setMonth(new Date().getMonth())),
  });

  const ref0 = useRef();
  const ref1 = useRef();
  let totalPurchase = [];
  let modalContent;
  // handle input change
 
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
        
          //const formattedQuantity = formatValue({
            //value: ingredientData?.quantity.toString(),
            //groupSeparator: '.',
            //decimalSeparator: ',',
            //fixedDecimalLength:2
          //});
          //const formattedCost = formatValue({
            //value: ingredientData?.cost.toString(),
            //groupSeparator: '.',
            //decimalSeparator: ',',
            //prefix:'$'
          //});
       
        

        list[index]["exists"] = ingredientData?.quantity;
        list[index]["unitValue"] =ingredientData?.cost;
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

  const handleCash = (e, value) => {
  
    let finalValue = value === undefined ? e.target.value : value;
    let name = e.target?.name ? e.target.name : e;

    const cashBuyCopy = { ...cashBuy};

    cashBuyCopy[name] = finalValue;
    setCashBuy(cashBuyCopy);
   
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

  const NumberFormatCustom = React.forwardRef(function NumberFormatCustom(props, ref) {
   
    const { onChange, ...other } = props;
  
    return (
      <NumberFormat
        {...other}
        getInputRef={ref}
        onValueChange={(values) => {
          onChange({
            target: {
              name: props.name,
              value: values.value,
            },
          });
        }}
        thousandSeparator
        isNumericString
        prefix="$"
      />
    );
  });
  
  //NumberFormatCustom.propTypes = {
    //name: PropTypes.string.isRequired,
    //onChange: PropTypes.func.isRequired,
  //};
  

  function isNumberKey(evt){
  
    let charCode = (evt.which) ? evt.which : evt.keyCode;
    if (charCode == 46 || charCode > 31 && (charCode < 48 || charCode > 57)){
        evt.preventDefault();
       
        return false;
    }
    return true;
  }

  let btnClass;
  let emptyValues=[]
  let btnActive= "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm";
let btnDisabled="pointer-events-none	opacity-50 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm";

  const tableHasEmptyValues=(eachInput)=>{
    const valuesWithoutSpaces=Object.entries(eachInput).map(([key,val])=>{

      if(key!=='exists' && key!=='unitValue' ){
        
        if(val==='' || val===0 || val===undefined || typeof val==='object' || typeof val==='number'){
          return val
          
          
              }else{
                
                val = val.replace(/\s/g, '');
                return val
              }
      }

    })
  
  //const objectValues=Object.values(eachInput)
 
  //const valuesWithoutSpaces=objectValues.map((val)=>{
   
    //if(val==='' || val===0 || val===undefined || typeof val==='object' || typeof val==='number'){
//return val


  //  }else{
      
    //  val = val.replace(/\s/g, '');
     // return val
    //}
  //})

   
 if(valuesWithoutSpaces.some(val => val === null || val === ""  || val === " " || val === 0 || val === "00"|| val === "0" )){
  return true
 } else{
  return false
 }
  }


  const checkValidation=inputList.map((eachInput,i)=>{
    //if(eachInput.exists===0){
      //delete eachInput.exists
    //}
    //if(eachInput.unitValue===0){
      //delete eachInput.unitValue
    //}
 
   emptyValues.push(tableHasEmptyValues(eachInput))
    
  })
 
  const checkTableForm=()=>{
    if(emptyValues.includes(true)  ){
     
     return false
    }else{
      return true
    }
  }
  const checkInputList=()=>{
    if(purchaseForm.nameCompany !== "" &&
    purchaseForm.invoiceNumber!=="" &&
    
  purchaseForm.invoiceStatus!=="" 
   ){
    return true
  }else{return false}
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
        <InputDate format='dd/MM/yyyy' inputVariant="outlined" value={cashBuy.purchaseDate} onChange={(value)=>{
        
          
          const e={target:{value:value,
            name:'purchaseDate'
          }}
          handleCash(e)}}></InputDate>
      </label>
      <label>
        Fecha de pago:
        <InputDate format='dd/MM/yyyy'  inputVariant="outlined" value={cashBuy.paymentDate} onChange={(value)=>{
          const e={target:{value:value,
            name:'paymentDate'
          }}
          handleCash(e)}}></InputDate>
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
  <div className="grid grid-cols-3 border" key={i}>
    <div className="w-40 border-l border-r flex  items-center justify-center">
    <h2 className="text-center  ">Cuota {actualDue}</h2>
    </div>
    <div className="w-40 border-l border-r flex  items-center justify-center">
                <h2 className="text-center  ">{formattedCost}</h2>
                </div>
    <div className="w-40 border-l border-r">
    <InputDate format='dd/MM/yyyy' disabled={true} disableFuture={false} value={new Date(new Date().setMonth(new Date().getMonth()+actualDue))} maxDate={new Date(new Date().setFullYear(new Date().getFullYear() + 1))} onChange={(e)=>{}}></InputDate>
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
      totalProduct: '',

    },
  ])
  setPurchaseForm({
    nit: { label: "", id: "" },
    nameCompany: { label: "", id: "" },
    description:"",
    paymentMethod: "",
    purchaseDate: new Date,
    paymentDate: new Date,
    invoiceNumber: "",
    movement: "",
    vat:'',
    dues:1,
    total:0
  })
}
const createPurchase=async ()=>{
  let paymentMediums=[]
  
  let credits=[]
  let cash=[]

  const purchaseItems=inputList.map((items)=>{
    return {ingredientId:items.ingredient.id,
    quantity:Number(items.quantity),
     unitCost:Number(items.totalProduct),
    }
  })


    if(purchaseForm.paymentMethod===1){

      paymentMediums.push({type:2,value:Number(purchaseForm.total),vaucher:'',paymentDate:cardBuy.paymentDate,estimatedDate:new Date(new Date().setMonth(new Date().getMonth()+purchaseForm.dues))})
    }else{
      paymentMediums.push({type:0,value:Number(purchaseForm.total),vaucher:'',date:cashBuy.paymentDate})
    }
  


  const purchaseFinal={
    number:purchaseForm.invoiceNumber,
    date:new Date,
    providerId:purchaseForm.nit.id,
    provider:{
      id:purchaseForm.nit.id
    },
  purchaseItems:purchaseItems,
  paymentMediums,
  total:Number(purchaseForm.total),

      isPaid: purchaseForm.invoiceStatus===0?true:false,
      iva:purchaseForm.vat===''?0:purchaseForm.vat
    }
  
  try{
    const res = await fetch(
      `${BASE_URL_PURCHASES_SERVICE}/api/Purchase`,
      {
        body: JSON.stringify(purchaseFinal),
        headers: {
          'accept': '*/*',
          'Content-Type': 'application/json-patch+json',
          Authorization: token
        },
        method: 'POST'
      }
    )
    if (res.status===201 || res.status===200 || res.status===204 ) {
      setShowConfirmPurchase(false);
cleanForm()
      alertService.success('Compra realizada correctamente')
      props.refetchData()
  }else{
       res.text().then(text => {
        
          alertService.error(text)
          setShowConfirmPurchase(false)
          cleanForm()})
  }
    
  }catch(error){
    console.log(error)
    alertService.error('No se ha podido realizar la compra correctamente.')
    //setShowConfirmPurchase(false);
    //cleanForm()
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
const showAddClick=(i)=>{

if(inputList.length - 1 === i && checkTableForm()){
return (
  <button onClick={handleAddClick} >
    <AddCircleIcon color="success" />
  </button>
  
)
}else{
  return (
    <button onClick={handleAddClick} className=" pointer-events-none">
      <AddCircleIcon color="success" style={{opacity:'20%'}}/>
    </button>
    
  )
}

  }
  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap justify-between items-center pb-20 pt-8">
        <label className="flex flex-col mt-2">
      
          <Autocomplete
            noOptionsText={"Sin resultados."}
            disablePortal
            id="nameCompany"
            options={providersNames}
            sx={{ width: 200 ,marginTop:1}}
            //inputValue={x.ingredient?.label}
            
            name="nameCompany"
            ref={ref0}
            value={purchaseForm.nameCompany}
            onChange={(e, value) => {
              const name = ref0.current.getAttribute("name");
              handleForm(name, value);
            }}
            getOptionLabel={(option) => (option.label ? option.label : "")}
            isOptionEqualToValue={(option, value) => option.label === value}
            renderInput={(params) => {
              return (
                <TextField {...params} label={"Proveedor"} name="nameCompany"  />
              );
            }}
          />
        </label>
        <label  className="flex flex-col mt-2">
         
          <Autocomplete
            noOptionsText={"Sin resultados."}
            //disabled
            disablePortal
            id="combo-box-demo"
            options={providersList}
            sx={{ width: 200 ,marginTop:1}}
            name="nit"
            //inputValue={x.ingredient?.label}

            ref={ref1}
            value={purchaseForm.nit}
            onChange={(e, value) => {
              const name = ref1.current.getAttribute("name");
              handleForm(name, value);
            }}
            getOptionLabel={(option) => (option.label ? option.label : "")}
            isOptionEqualToValue={(option, value) => option.label === value}
            renderInput={(params) => {
              return <TextField {...params} label={"Proveedor Nit"} name="provider" />;
            }}
          />
        </label>
        <label className="flex flex-col mt-2">
          
          <TextField id="outlined-basic" label="Número de factura" variant="outlined" type="number"  sx={{ width: 200 ,marginTop:1}} className="text-center  border"
            name="invoiceNumber" placeholder="Número de factura" value={purchaseForm.invoiceNumber}  onKeyPress={isNumberKey} onChange={(e) => handleForm(e)}/>
      
        </label>
        <label className="flex flex-col  mt-2">
          
          <TextField
            id="outlined-select-currency"
            select
            
            label={"Estado de la factura"}
            defaultValue={1}
            value={purchaseForm.invoiceStatus}
            name="invoiceStatus"
            onChange={(e) => handleForm(e)}
            sx={{ width: 200 ,marginTop:1}}
          >
            {invoiceStatus.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </label>
        <label className="flex flex-col mt-4">
     
        <NumberFormat
  customInput={TextField}
  allowNegative={false}
  name='vat'
  label="IVA"
  thousandSeparator='.'
  decimalSeparator=","
  prefix="$"
  inputProps={{maxLength:20}}
  onValueChange={(e) =>  {
    let name='vat'
    let value=e.value
    handleForm(name,value)}}
  value={purchaseForm.vat}
  
  variant="outlined"
/>
      
        </label>

      
        
      </div>

      <div className="border">
        <div className="grid grid-cols-7	" id="bg-goin">
          <div className=" h-10 text-center flex items-center justify-center text-white" >
           <div className="border-r-2 border-gray-100 h-6 w-full"><p className="w-full text-center">Artículos </p></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white" >
            <div className="border-r-2 border-gray-100 h-6 w-full"><p className="w-full text-center">Existencias </p></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
            <div className="border-r-2 border-gray-100 h-6 w-full"><p className="w-full text-center">Valor unitario existente</p></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
            <div className="border-r-2 border-gray-100 h-6 w-full"><p className="w-full text-center">Presentación </p></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
            <div className="border-r-2 border-gray-100 h-6 w-full"><p className="w-full text-center">Cantidad </p></div>
          </div>
          <div className=" h-10 text-center flex items-center justify-center text-white">
          <div className="border-r-2 border-gray-100 h-6 w-full"><p className="w-full text-center">Valor unitario compra</p></div>
          </div>
         
          <div className=" h-10 text-center flex items-center justify-center text-white">
            {" "}
            Acciones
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
                <Autocomplete
                 key={x.ingredient?.id}
                 loadingText={'Cargando...'}
                 value={x.ingredient?.label}
                  noOptionsText={"Sin resultados."}
                  disablePortal
                  id="combo-box-demo"
                  options={ingredientsList}
                  
                  inputValue={x.ingredient?.label}
                  getOptionDisabled={(option)=>{
                    if (inputList.some((list) => list.ingredient?.label === option.label)) {
                      return true;
                    }
                   }}
                  onChange={(e, value) => handleInputChange(e, i, value)}
                  getOptionLabel={(option) =>
                    option.label ? option.label : ""
                  }
                  renderInput={(params) => {
                    return (
                      <TextField
                        {...params}
                        name="ingredient"
                        value={x.ingredient}
                      />
                    );
                  }}
                />
                <CurrencyInput
                  intlConfig={{ locale: 'es-CO'}}
                  className="text-center bg-gray-100 border"
                          maxLength={11}
                            onKeyPress={isNumberKey}
                            name="exists"
                            placeholder="Existencias"
                            readOnly={true}
                            value={x.exists}
                            decimalSeparator="," 
                            groupSeparator="."
                            //onBlur={props.onBlur}
                            onValueChange={(value,name) =>{ 
                              const e={target:{
                                value:value,
                                name:name,

                              }}
                              handleInputChange(e,i)}}
                            
                        />
              <CurrencyInput
                  intlConfig={{ locale: 'es-CO'}}
                  className="text-center bg-gray-100 border"
                          maxLength={11}
                            onKeyPress={isNumberKey}
                            className="text-center bg-gray-100 border"
                            name="unitValue"
                            placeholder="Valor unitario existente"
                            readOnly={true}
                            value={x.unitValue}
                            prefix='$'
                            decimalSeparator="," 
                            groupSeparator="."
                            //onBlur={props.onBlur}
                            onValueChange={(value,name) =>{ 
                              const e={target:{
                                value:value,
                                name:name,

                              }}
                              handleInputChange(e,i)}}
                            
                        />
               
                <input
                  className="text-center bg-gray-100 border"
                  name="presentation"
                  placeholder="Presentación "
                  readOnly={true}
                  value={capitalize(x.presentation)}
                  onChange={(e) => handleInputChange(e, i)}
                />
                  <CurrencyInput
                  intlConfig={{ locale: 'es-CO'}}
                          className="text-center"
                          maxLength={11}
                          name="quantity"
                            id={'quantity'}
                            placeholder={'Cantidad'}
                            onKeyPress={isNumberKey}
                            value={x.quantity}
                            decimalSeparator="," 
                            groupSeparator="."
                            //onBlur={props.onBlur}
                            onValueChange={(value,name) =>{ 
                              
                              const e={target:{
                                value:value!==undefined?value:'',
                                name:name,

                              }}
                              handleInputChange(e,i)}}
                            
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
               {/* <CurrencyInput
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
                  
                >
                   {showAddClick(i)}
                
                  {inputList.length !== 1 && (
                    <button
                      className="mr10"
                      onClick={() => handleRemoveClick(i)}
                    >
                      <RemoveCircleIcon color="error" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-7 border-b border-gray-200	">
          <div></div>
          <div></div>
          <div className="text-center h-10 flex flex-col items-center justify-center">Subtotal</div>
          <div></div>
          <div></div>
          <div className="text-center flex flex-col items-center justify-center bg-gray-100 overflow-hidden">
            {totalPurchase.length > 0
              ? currencyFormatter.format(totalPurchase.reduce((a, b) => Number(a) + Number(b)))
              : 0}
          </div>
          <div></div>

          <div></div>
        </div>
        <div className="grid grid-cols-7	">
          <div></div>
          <div></div>
          <div className="text-center h-10 flex flex-col items-center justify-center">Total compra</div>
          <div></div>
          <div></div>
          <div className="text-center flex flex-col items-center justify-center bg-gray-100 overflow-hidden">
            {totalPurchase.length > 0
              ? currencyFormatter.format(totalPurchase.reduce((a, b) => Number(a) + Number(b))) 
              : 0}
          </div>
          <div></div>

          <div></div>
        </div>
      </div>
      <section className="flex justify-center w-full">
        <div className="flex justify-between w-96	p-4	mt-10 ">
          <button
            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={() => Router.push("/administration/purchases")}
          >
            Regresar
          </button>
          <button
            className={checkTableForm() && checkInputList()?btnActive:btnDisabled}
            onClick={() =>setShowModal(true)}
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
          styles={{ modal: { padding: 0, margin: 0} }}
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
          styles={{ modal: { padding: 0, margin: 0} }}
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
    </div>
  );
};
export default TableForm;
