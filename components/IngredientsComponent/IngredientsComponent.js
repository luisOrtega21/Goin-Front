import React, { useState, useReducer, useEffect } from "react";
import ReactDOM from "react-dom";
import { FormikProvider, useFormik } from "formik";
import Container from "../Containers/Container";
import { selectOption } from "../../config/variables";
import { requiredField } from "../../config/variables";
import { selectAcorrectOption } from '../../config/variables'
import LocalDiningIcon from '@material-ui/icons/LocalDining';
import { BASE_URL_INGREDIENTS_SERVICE } from "../../config/variables";
import useIngredients from "../../repositories/useIngredients";

import { useCookie, useCookieStorage } from '../../hooks/useStorage'
import { handleCurrencyChange } from '../../utils/commonFunctions'
import useUser from "../../hooks/useUser";
import { useQuery } from "react-query";

const initialState = {
  id: "",
  name: "",
  presentation: selectOption,
  category: selectOption,
  isActive:true,
  quantity: '',
  code:'',
  cost: '',
  add: true,
};
const reducer = (state, action) => {
  switch (action.type) {
    case "add":
      return initialState;
    case "delete":
      return action.payload;
    case "edit":
      return action.payload;
    case "set":
      return action.payload;
    case "close":
      return initialState;
    default:
      return state;
  }
};
const IngredientsComponent = ({
  show,
  onClose,
  containerClasses,
  
}) => {
  const [isBrowser, setIsBrowser] = useState(false);
 
  const {isAdmin}=useUser()
  const [state, dispatch] = useReducer(reducer, initialState)
  const [presentationList, setPresentationList] = useState([])
  const [categoriesList, setCategoriesList] = useState([])
  const { createNewIngredient } = useIngredients()
  const [items, setItems] = useState([]);
  const title = "Crear Ingrediente";
  const modalIcon = <LocalDiningIcon style={{ color: 'white', fontSize: 25 }} ></LocalDiningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const [token] = useCookie({ key: 'goin-token' })
  const capitalize = (string) => {
    return string?.charAt(0).toUpperCase() + string?.slice(1).toLowerCase();
  };

  const refetchAll=()=>{
    refetchIngredientAll()
    refetchGetIngredientCategories()
    refetchGetIngredientPresentation()
  }

  const {data:ingredientAll,isLoading,refetch:refetchIngredientAll} =useQuery("getIngredientAll", async () => {
    const res = await fetch(`${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient/GetIngredientAll`, {
        headers: { Authorization: token }
    })
    return await res.json()
  })
  
  const {data:GetIngredientCategories,refetch:refetchGetIngredientCategories} =useQuery("GetIngredientCategories", async () => {
    const res = await fetch(`${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient/GetIngredientCategories`, {
        headers: { Authorization: token }
    })
    return await res.json()
  })
  const {data:GetIngredientPresentation,refetch:refetchGetIngredientPresentation} =useQuery("GetIngredientPresentation", async () => {
    const res = await fetch(`${BASE_URL_INGREDIENTS_SERVICE}/api/Ingredient/GetIngredientPresentation`, {
        headers: { Authorization: token }
    })
    return await res.json()
  })



  useEffect(() => {
   setIsBrowser(true)
       if(ingredientAll && GetIngredientCategories && GetIngredientPresentation ){
        const dataToUpperCase = ingredientAll.map((item) => ({
          id: item.id,
          name: capitalize(item.name),
        
        }))
      setItems(dataToUpperCase)
      const data2ToUpperCase=GetIngredientCategories.map((item)=>({
        id:item.id,
        name:capitalize(item.name)
      }))
      setCategoriesList(data2ToUpperCase.concat({
        id: -1,
        name: selectOption,
      }))
      const data3ToUpperCase=GetIngredientPresentation.map((item)=>({
        id:item.id,
        name:capitalize(item.name)
      }))
      setPresentationList(data3ToUpperCase.concat({
        id: -1,
        name: selectOption,
      }))
       }
     
    
   
  }, [ingredientAll,GetIngredientCategories,GetIngredientPresentation])


  const submitClient = async () => {

    const foundCategoryName = categoriesList.filter(element => element.name === formik.values.category);
    const categoryId = foundCategoryName[0]?.id
    const foundPresentationName = presentationList.filter(element => element.name === formik.values.presentation);
    const presentationId = foundPresentationName[0]?.id
const quantity=formik.values.quantity===''|| formik.values.quantity===null || formik.values.quantity===undefined?0:formik.values.quantity
const cost=formik.values.cost===''|| formik.values.quantity===null || formik.values.quantity===undefined?0:formik.values.cost
    const newIngredient = {
      name: formik.values.name,
      presentation: presentationId,
      category: categoryId,
      code:formik.values.code,
      isActive:formik.values.isActive,
      quantity: parseInt(quantity),
      cost: parseInt(cost)
    }

    await createNewIngredient(newIngredient,null,refetchAll).then((res)=>{
   
      onClose()
    formik.resetForm()})
    
   
  
  }
  const formik = useFormik({
    initialValues: {
      name: state.name,
      presentation: state.presentation,
      category: state.category,
      quantity: state.quantity,
      code:state.code,
      cost: state.cost,
      isActive:state.isActive,
    },
    enableReinitialize: true,
    validate: (values) => {
      const errors = {};
      if (!values.name) {
        errors.name = requiredField;
      }

      if (!values.quantity) {
        errors.quantity = requiredField;
      }
      //if (!values.cost) {
        //errors.cost = requiredField;
      //}
      //if (!values.code) {
        //errors.code = requiredField;
      //}
      if (values.presentation === selectOption) {
        errors.presentation = selectAcorrectOption;
      }
      if (values.category === selectOption) {
        errors.category = selectAcorrectOption;
      }


      return errors;
    },
    onSubmit: (values) => {
     
      submitClient();
    },
  });
  const options = presentationList.map(presentation => presentation)
  const categoryOptions = categoriesList.map(presentation => presentation)
  const checkFieldValidation = (value, touched) => {
    if (touched && value) {
      return true;
    } else {
      return false;
    }
  }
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
          controlClasses: "w-full md:w-8/12",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12 flex justify-center	",
          inputClassName: "w-full ",
          minLength: 2,
          maxLength: 50,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.name },
          error: {
            value: checkFieldValidation(
              formik.errors.name,
              formik.touched.name
            ),
          },
          value: { value: formik.values.name },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
        {
          name: "presentation",
          type: "select",
          order: 2,
          labelText: "Selecciona la presentación",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12 flex justify-center	",
          labelClassName: "block w-56 mb-2",
          inputClassName: "w-full ",
          controlClasses: "w-full md:w-8/12",
          options: options,
          value: formik.values.presentation,
          readOnly: false,
          helperText: { value: formik.errors.presentation },
          error: {
            value: checkFieldValidation(
              formik.errors.presentation,
              formik.touched.presentation
            ),
          },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
          handleId: false,
        },
        {
          name: "category",
          type: "select",
          order: 2,
          labelText: "Selecciona la categoría.",
          labelClassName: "block w-56 mb-2",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12 flex justify-center	",
          inputClassName: "w-full ",
          controlClasses: "w-full md:w-8/12",
          options: categoryOptions,
          value: formik.values.category,
          readOnly: false,
          helperText: { value: formik.errors.category },
          error: {
            value: checkFieldValidation(
              formik.errors.category,
              formik.touched.category
            ),
          },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
          handleId: false,
        },
        {
          name: "quantity",
          type: "currency", 
          order: 2,
          labelText: "Cantidad",
          controlClasses: "w-full md:w-8/12",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12 flex justify-center	",
          inputClassName: "w-full text-center pt-2 pb-2",
           readOnly: false,
           prefix:' ',
           min: 0,
           max: 10,
          required: false,
          readOnly: !isAdmin ? true : false,
          helperText: { value: formik.errors.quantity },
          maxLength: 10,
          //error: {
            //value: checkFieldValidation(
              //formik.errors.quantity,
              //formik.touched.quantity
            //),
          //},
          value: { value: formik.values.quantity },
          onChange: { value: (value) => handleCurrencyChange(formik, 'quantity', value) },
          onBlur: { value: formik.handleBlur },
        },
        {
          name: "cost",
          type: "currency",
          order: 2,
          labelText: "Precio unitario",
          controlClasses: "w-full md:w-8/12",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12 flex justify-center	",
          inputClassName: "w-full text-center pt-2 pb-2",
          minLength: 2,
          maxLength: 10,
          required: false,
          readOnly: !isAdmin  ? true : false,
          helperText: { value: formik.errors.cost },
          //error: {
            //value: checkFieldValidation(
              //formik.errors.cost,
              //formik.touched.cost
            //),
          //},
          value: { value: formik.values.cost },
          onChange: { value: (value) => handleCurrencyChange(formik, 'cost', value) },
          onBlur: { value: formik.handleBlur },
        },
        {
          name: "code", 
          type: "text", 
          order: 1,
          labelText:"Código", 
          controlClasses: "w-full md:w-8/12",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12 flex justify-center	",
          inputClassName: "w-full ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.code },
          error: { value: checkFieldValidation(formik.errors.code, formik.touched.code) },
          value: { value: formik.values.code },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
        {
          name: "isActive",
          type: "checkBox",
          labelText: "Ingrediente activo:",
          controlClasses: "w-full md:w-8/12",
          labelClassName: "inline mt-2 sm:w-full  md:w-3/6	  lg:w-8/12		 ",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12 flex justify-center	",
          inputClassName: "w-full ",
          required: true,
          readOnly: false,
          value: formik.values.isActive,
          helperText: {value: formik.errors.isActive},
          error:{value: checkFieldValidation(formik.errors.isActive, formik.touched.isActive)},
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        }, 
      ],
      className: "w-full",
      order: 2,
    },
   
  ];
  const handleClose = (e) => {
    e.preventDefault();
    formik.resetForm()
    onClose();
  };

  const checkForm=()=>{
  
    if((!formik.values.name || formik.values.name==='') || (!formik.values.code || formik.values.code==='')  || (!formik.values.category ||formik.values.category==="Selecciona una opción") || (!formik.values.presentation ||formik.values.presentation==="Selecciona una opción") ){
        return false
    }else{
     
        return true
    }
}

  const modalContent = show ? (
    <div
      className="fixed z-10 inset-0 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          aria-hidden="true"
        ></div>

        <span
          className="hidden sm:inline-block sm:align-middle sm:h-screen"
          aria-hidden="true"
        >
          &#8203;
        </span>
        <div
          className={`inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle ${containerClasses}`}
        >
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 dark:bg-gray-800">
            <div className="sm:flex sm:items-start">
              <div className={modalIconBackground}>{modalIcon}</div>
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3
                  className="text-lg leading-6 font-medium text-gray-900 dark:text-gray-300"
                  id="modal-title"
                >
                  {title}
                </h3>
                <div className="w-full"><Container containerClassName="w-full mt-4" items={modalItems}></Container></div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse dark:bg-gray-800">
            <button
              onClick={submitClient}
              type="button"
              className={checkForm()?"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm":"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-400 text-base font-medium text-white hover:bg-green-500 pointer-events-none opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"}
            >
              Aceptar
            </button>
            <button
              onClick={handleClose}
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  if (isBrowser) {
    return ReactDOM.createPortal(
      modalContent,
      document.getElementById("modal-root")
    );
  } else {
    return null;
  }
};

export default IngredientsComponent;
