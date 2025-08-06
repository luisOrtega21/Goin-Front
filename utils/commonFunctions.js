/* 
    Summary: Function to handle currency in inputs 
        Arguments: 
        formik (formik hook) => Formik instance
        field (string) => formik field name
        value (number) => new value to set in the input
*/ 
export const handleCurrencyChange = (formik, field, value) => {
    formik.setFieldValue(field, value);
}
export const capitalize = (string) => {

    return string?.charAt(0).toUpperCase() + string?.slice(1);
  };

export const mergeArrays=(arrays)=>{
  let merged = [].concat.apply([], arrays);
  return merged
 } 

export const sum = (array)=>array?.reduce((a, b) => a + b)
export const NumberPercentFormatter = new Intl.NumberFormat('es-CO', {
    style: 'percent',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

export const getValidDateFormat = (value) => {
      
    const date = new Date(value);
   {/* const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
const day = date.getUTCDate();*/}
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    return `${year},${month},${day}`;
}

export const getValidDateFormatWithSlash = (value) => {
      
  const date = new Date(value);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  
  return `${year}/${month}/${day}`;
}

export const getValidDateFormatWithHours = (value) => {

  const date = new Date(value);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const formatTime=date.toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1");
  return formatTime
}

export const formatDateAndHours = (value) => {

  const date = new Date(value);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  
  
  const formatTime=date.toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1");
  return `${year},${month},${day} ${formatTime}`;
}
Date.prototype.toJSON = function(){
  const hoursDiff = this.getHours() - this.getTimezoneOffset() / 60;
  this.setHours(hoursDiff);
  return this.toISOString();
};

export const checkFieldValidation = (value, touched) => {
  if (touched && value) {
    return true;
  } else {
    return false;
  }
}

export const  parseJwt =(token)=> {
  let base64Url = token.split('.')[1];
  let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  let jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));
  const res=JSON.parse(jsonPayload)

  return {userName:res['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'],
  userId:res['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
  email:res['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress']
}
}

export const groupProductsByCategory = (products) => {
  let group = products.reduce((r, a) => {
      r[a?.category] = [...(r[a?.category] || []), a];
      return { ...r };
    }, {});
  return group;
}

export const sortProductsByAllCategory = (group) => {
  return group.sort((a, b) => {
      if(a[0].category === "Todos" || b[0].category === "Todos"){
        if(a[0].category === "Todos"){ return 1; } else { return -1;}
      }else if((a[0].category < b[0].category)){ return -1;
      }else if(a[0].category > b[0].category) { return 1; }else { return 0}
    })
}


export const removeDollarSign=(number)=>{
  let finalValue = number.split('.').join("");
     
  return finalValue.substring(1);
}
export  function bytesToPdf(base64Data) {
  function base64ToArrayBuffer(data) {
      var binaryString = window.atob(data);
      var binaryLen = binaryString.length;
      var bytes = new Uint8Array(binaryLen);
      for (var i = 0; i < binaryLen; i++) {
          var ascii = binaryString.charCodeAt(i);
          bytes[i] = ascii;
      }
      return bytes;
  };
  var arrBuffer = base64ToArrayBuffer(base64Data);


  var newBlob = new Blob([arrBuffer], { type: "application/pdf" });


  if (window.navigator && window.navigator.msSaveOrOpenBlob) {
      window.navigator.msSaveOrOpenBlob(newBlob);
      return;
  }


  var data = window.URL.createObjectURL(newBlob);

 return data
}

export const sortFromHigestToLower=(array)=>array.sort((a,b)=>b.number-a.number)
export const sortFromLowerToHigest=(array)=>array.sort((a,b)=>a.number-b.number)
export const parseCookie = str =>
str?
.split(';')
.map(v => v.split('='))
.reduce((acc, v) => {
  acc[decodeURIComponent(v[0].trim())] = decodeURIComponent(v[1].trim());
  return acc;
}, {});


export function isLetterKey(evt){

  let charCode = (evt.which) ? evt.which : evt.keyCode;
 
  if ((charCode  >= 65 && charCode  <= 90) || (charCode  >= 97 && charCode  <= 122) || (charCode===32) ) {
     
      return true
  }
  evt.preventDefault();
     
      return false;
}

export function isValidEmail(val) {
  let regEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  if (!regEmail.test(val)) {

    return false;
  }else{
  
    return true
  }
}

export function idGenerator(){
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}