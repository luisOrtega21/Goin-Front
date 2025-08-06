
import React, { useState, useEffect, useReducer, useRef } from 'react';
import useCategories from '../../hooks/useCategories';
import useUser from '../../hooks/useUser';
import CategoryRoundedIcon from '@material-ui/icons/CategoryRounded';
import WarningIcon from '@material-ui/icons/Warning';
import { useCookie } from '../../hooks/useStorage';
import { useFormik } from "formik";
import ReactDOM from "react-dom";
import Container from "../Containers/Container";
import { BASE_URL_PRODUCTS_SERVICE, requiredField } from '../../config/variables';
import { alertService } from '../../service/AlertService';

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
const CategoryComponent=({show,
    onClose,
    containerClasses,})=>{

     
    const [state, dispatch] = useReducer(reducer, initialState)
   
    const [isBrowser, setIsBrowser] = useState(false);
 
  const {isAdmin}=useUser()
 
  const [presentationList, setPresentationList] = useState([])
  const [categoriesList, setCategoriesList] = useState([])
  
  const [items, setItems] = useState([]);
  const title = "Categorías";
  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  const modalIcon = <CategoryRoundedIcon style={{ color: 'white', fontSize: 25 }} ></CategoryRoundedIcon>
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"

  const [token] = useCookie({ key: 'goin-token' })
  const capitalize = (string) => {
    return string?.charAt(0).toUpperCase() + string?.slice(1).toLowerCase();
  };

  

  useEffect(() => {
   setIsBrowser(true)
      
    
   
  }, [])


  const submitClient = async () => {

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
        )
           
        if (res.status===201 || res.status===200 || res.status===204 ) {
          setShowModal(false);
          formik.resetForm();
          alertService.success('Categoría editada correctamente.')
        }else{
          res.text().then(text => {
                      
            alertService.error(text)
            setShowModal(false);
            formik.resetForm();})
        }
       
      }
      else if (state.id === '' && !state.delete) {
        try {
          const res = await fetch(
            `${BASE_URL_PRODUCTS_SERVICE}/api/ProductType`,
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
        
            
          if (res.status===201 || res.status===200 || res.status===204 ) {
            
            formik.resetForm();
            alertService.success('Categoría creada correctamente.')
            onClose()
          }else{
            res.text().then(text => {
                        
              alertService.error(text)
              onClose()
              formik.resetForm();})
          }
        } catch (error) {
          console.log(error)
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
        )
        if (res.status===201 || res.status===200 || res.status===204 ) {
          setShowModal(false);
          formik.resetForm();
          alertService.success('Categoría eliminada correctamente.')
        }else{
          res.text().then(text => {
                      
            alertService.error(text)
            setShowModal(false);
            formik.resetForm();})
        }
      }
     
  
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
  const handleClose = (e) => {
    e.preventDefault();
    formik.resetForm()
    onClose();
  };

  const checkForm=()=>{
  
    if((!formik.values.name || formik.values.name==='') ){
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
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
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
              onClick={formik.handleSubmit}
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
}
export default CategoryComponent