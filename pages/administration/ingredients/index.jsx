import React, { useState, useEffect, useReducer } from "react";
import LayoutMain from "../../../components/layouts/LayoutMain";
import Footer from "../../../components/Footer/Footer";
import EditIcon from '@material-ui/icons/Edit';
import Modal from '../../../components/Modals/Modal';
import Container from '../../../components/Containers/Container';
import LocalCafeRoundedIcon from '@material-ui/icons/LocalCafeRounded';
import WarningIcon from '@material-ui/icons/Warning';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import { useFormik } from 'formik';
import { alertService } from '../../../service/AlertService';
import currencyFormatter from "../../../utils/formats/currencies/col";
import { BASE_URL_INGREDIENTS_SERVICE, companyName, ingredientsTitle } from "../../../config/variables";
import MasterView from "../../../components/MasterView/MasterView";
import useIngredients from "../../../repositories/useIngredients";
import { selectOption } from "../../../config/variables";
import { requiredField } from "../../../config/variables";
import { selectAcorrectOption } from '../../../config/variables'
import IngredientsComponent from "../../../components/IngredientsComponent/IngredientsComponent";
import Head from 'next/head'
import { useCookie } from "../../../hooks/useStorage";
import { handleCurrencyChange, parseCookie } from "../../../utils/commonFunctions";
import useUser from "../../../hooks/useUser";
import useMediaQuery from "../../../hooks/useMediaQuery";
import { useQuery } from "react-query";


const initialState = {
  id: '',
  name: '',
  presentation: selectOption,
  category: selectOption,
  quantity: '',
  cost: '',
  isActive:'',
  delete: false,
  add: true,
  edit: false
}
const reducer = (state, action) => {
  switch (action.type) {
    case 'add':
      return initialState;
    case "delete":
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

const ingredients = () => {
  function numberWithPoints(x) {
    return x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ".")
  }
 
  const { createNewIngredient, editNewIngredient, deleteNewIngredient } = useIngredients()
  const [state, dispatch] = useReducer(reducer, initialState)
  const [modalTitle, setModalTitle] = useState('');
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [presentationList, setPresentationList] = useState([])
  const [categoriesList, setCategoriesList] = useState([])
  const isMd = useMediaQuery(' (max-width: 768px)');
  const {isAdmin}=useUser()
  const [token] = useCookie({key: 'goin-token'})
  const capitalize = (string) => {
    return string?.charAt(0).toUpperCase() + string?.slice(1).toLowerCase();
  };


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
   
       if(ingredientAll && GetIngredientCategories && GetIngredientPresentation ){
        const dataToUpperCase = ingredientAll.map((item) => ({
          id: item.id,
          name: capitalize(item.name),
          category: capitalize(item.category),
          cost: item.cost,
          quantity: numberWithPoints(item.quantity),
          presentation: capitalize(item.presentation),
          code:item.code,
          isActive:item.isActive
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
     
    
   
  }, [showModal,ingredientAll,GetIngredientCategories,GetIngredientPresentation])

  const [headers, setHeaders] = useState([
    {
      field: 'name', headerName: 'Nombre', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Nombre'}
        </strong>
      ),
      align:'center',
      align:'center',
      headerAlign: 'center',
      flex: 0.80,
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
    },
    {
      field: 'presentation', headerName: 'Presentacion', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Medida'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 1,
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
    },
    {
      field: 'category', headerName: 'Categoría', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Categoría'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.80,
      sortable:false, 
    
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
      type:'text',
    },
    {
      field: 'quantity', headerName: 'Cantidad', editable: false,
      renderHeader: (params) => (
        <strong>
          {'Cantidad'}
        </strong>
      ),
      align:'center',
      headerAlign: 'center',
      flex: 0.80,
      type: "number",
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
    },
    {
      field: "cost",
      headerName: "Precio",
      editable: false,
      renderHeader: (params) => <strong>{"Precio"}</strong>,
      valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
      align:'center',
      headerAlign: 'center',
      flex: 0.80,
      type: "number",
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
    },  
    {
      field: "isActive",
      headerName: "isActive",
      editable: false,
      renderHeader: (params) => <strong>{"Estado"}</strong>,
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
      
      valueFormatter: (params) =>params.row?.isActive?'Activa':'Inactiva',
      align:'center',
      headerAlign: 'center',
      flex: 0.80,
      type: "number",
    },
    {
      field: "code",
      headerName: "Código",
      editable: false,
      renderHeader: (params) => <strong>{"Código"}</strong>,
      //valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
      headerAlign: "center",
      align:'center',
      flex: 0.80,
      type: "number",
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
    },
    {
      field: 'actions', headerName: '', headerClassName: 'hideColumn', editable: false, disableClickEventBubbling: true, sortable: false,
      renderHeader: (params) => <strong> {'Acciones'}</strong>,
      align:'center',
      headerAlign: 'center',
      flex: 0.50,
      disableColumnMenu: true,
      cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
      renderCell: (params) => {
        return (
          <div className="d-flex justify-content-between align-items-center" className={"cursor-pointer"}>
            <EditIcon className={"text-green-800 mr-4"} onClick={() => handleEdit(params)} />
            {!isAdmin ? null : <DeleteOutlineOutlinedIcon className={"text-red-400"} onClick={() => handleDelete(params)} />}
          </div>
        );
      }
    }
  ]);

  const formik = useFormik({
    initialValues: {
      name: state.name,
      presentation: state.presentation,
      category: state.category,
      quantity: state.quantity,
      isActive:state.isActive,
      cost: state.cost,
      code:state.code,
    },
    enableReinitialize: true,
    validate: (values) => {
      const errors = {}
      if (!values.name) {
        errors.name = requiredField;
      }

      //if (!values.quantity) {
        //errors.quantity = requiredField;
      //}
      //if (!values.cost) {
        //errors.cost = requiredField;
      ////}
      if (!values.code) {
        errors.code = requiredField;
      }
      if (values.presentation === selectOption) {
        errors.presentation = selectAcorrectOption;
      }
      if (values.category === selectOption) {
        errors.category = selectAcorrectOption;
      }
      if (values.name > 2) {
        errors.name = 'Limite excedido'
      }
      return errors;
    },
    onSubmit: (values) => {
      submitIngredient();
    },
  })

  const title = "Ingredientes";
  const disableSelectionOnClick = true;
  const pageSize = 3;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "comfortable";
  const modalIcon = <LocalCafeRoundedIcon style={{ color: 'white', fontSize: 25 }} ></LocalCafeRoundedIcon>
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"
  const modalContainerClasses = "w-full md:w-4/5"

  const handleEdit = (params) => {
    const rowValues = (params.row) === undefined ? params : (params.row);
  
    const payload = {
      id: rowValues['id'], 
      name: capitalize(rowValues['name']), 
        quantity:parseInt(rowValues['quantity']),
        cost:parseInt(rowValues['cost']),
        presentation:capitalize(rowValues['presentation']),
        category:capitalize(rowValues['category']),
        isActive:rowValues['isActive'],
        code:rowValues['code'],
      delete: false,
      add: false,
      edit: true
    }
    setModalTitle("Editar Ingrediente");
    dispatch({ type: 'edit', payload: payload })
    setShowModal(true);
  }
  const handleDelete = (params) => {
    const rowValues = (params.row);
    const payload = {
      id: params.row === undefined ? params.id : params.row.id,
      name: params.row === undefined ? params.name : params.row.name,
      delete: true,
      add: false,
      edit: false,
    };

    setModalTitle("Eliminar Ingrediente");
    dispatch({ type: "delete", payload: payload })

    setShowModal(true);
  }
  const handleAdd = () => {
    dispatch({ type: 'add' })
    setModalTitle('Agregar Ingrediente');

    setShowModal(true);
  }


const refetchAll=()=>{
  refetchIngredientAll()
  refetchGetIngredientCategories()
  refetchGetIngredientPresentation()
}

  const onClose = () => {
    dispatch({ type: 'close' });
    setShowModal(false);
    formik.resetForm();
    refetchAll()
  }
  const checkFieldValidation = (value, touched) => {
    if (touched && value) {
      return true;
    } else {
      return false;
    }
  }
  const submitIngredient = async () => {
    const foundCategoryName = categoriesList.filter(element => element.name === formik.values.category);
    const categoryId = foundCategoryName[0]?.id
    const foundPresentationName = presentationList.filter(element => element.name === formik.values.presentation);
    const presentationId = foundPresentationName[0]?.id

    const quantity=formik.values.quantity===''  || formik.values.quantity===null || formik.values.quantity===undefined?0:formik.values.quantity
const cost=formik.values.cost===''|| formik.values.quantity===null || formik.values.quantity===undefined?0:formik.values.cost
    const newIngredient = {
      id: state.id,
      name: formik.values.name,
      presentation: presentationId,
      category: categoryId,
      code:formik.values.code,
      isActive:formik.values.isActive,
      quantity: parseInt(quantity),
      cost: parseInt(cost)
    }

    if (state.add) 
    {
      createNewIngredient(newIngredient,setShowModal,refetchAll)
      formik.resetForm()
    } else if (state.delete) {
      deleteNewIngredient(state.id, setShowModal,refetchAll)
    } else {
      editNewIngredient(newIngredient, setShowModal,refetchAll)
    }
  }

  let modalComponent;
  const options = presentationList.map(presentation => presentation)
  const categoryOptions = categoriesList.map(presentation => presentation)
  const modalItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      formItems: [
        {
          name: "name", 
          type: "text", 
          order: 1,
          labelText:"Nombre", 
          controlClasses: "w-full md:w-8/12",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "mt-5 mb-5 w-11/12 h-12 inline-block lg:w-6/12 flex justify-center	",
          inputClassName: "w-full ",
          minLength: 2,
          maxLength: 30,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.name },
          error: { value: checkFieldValidation(formik.errors.name, formik.touched.name) },
          value: { value: formik.values.name },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
        },
        {
          name: "presentation",
          type: "select",
          order: 2,
          labelText: "Selecciona la presentación",
          inputContainerClassName: "mt-5 mb-5 w-11/12 h-12 inline-block lg:w-6/12 flex justify-center	",
          labelClassName: "block w-56 mb-2",
          inputClassName: "w-full ",
          controlClasses: "w-full md:w-8/12",
          options: options,
          value: formik.values.presentation,
          readOnly: false,
          helperText: { value: formik.errors.presentation },
          error: { value: checkFieldValidation(formik.errors.presentation, formik.touched.presentation) },
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
          handleId: false

        },
        {
            name: "category", 
            type: "select", 
            order: 2,
            labelText:"Selecciona la categoría.", 
            labelClassName: "block w-56 mb-2",
            inputContainerClassName: "mt-5 mb-5 w-11/12 h-12 inline-block lg:w-6/12 flex justify-center",
            inputClassName: "w-full ",
            controlClasses: "w-full md:w-8/12",
            options: categoryOptions,
            value: formik.values.category,
            readOnly: false,
            helperText: {value: formik.errors.category},
            error:{value: checkFieldValidation(formik.errors.category, formik.touched.category)}, 
            onChange: { value: formik.handleChange },
            onBlur: { value: formik.handleBlur },
            handleId:false
          },
          {
            name: "quantity", 
            type: "currency", 
            order: 2,
            labelText:"Cantidad", 
            controlClasses:"w-full md:w-8/12 ",
           labelClassName: "inline w-4/12 mt-2 ",
           inputContainerClassName: "mt-5 mb-5 w-11/12 h-12 inline-block lg:w-6/12 flex justify-center	",
           inputClassName: "w-full text-center pt-2 pb-2",
           minLength: 2,
           maxLength: 10,
           readOnly: false,
           prefix:' ',
           min: 0,
           max: 10,
            required: false, 
            readOnly:!isAdmin ? true : false,
            helperText: {value: formik.errors.quantity},
            //error:{value: checkFieldValidation(formik.errors.quantity, formik.touched.quantity)}, 
            value:{value: formik.values.quantity},
            onChange: { value: (value) => handleCurrencyChange(formik, 'quantity', value) },
            onBlur:{value: formik.handleBlur}, 
           
          },
          {
            name: "cost", 
            type: "currency",
            order: 2,
            labelText:"Precio", 
            controlClasses: "w-full md:w-8/12",
            labelClassName: "inline w-4/12 mt-2",
            inputContainerClassName: "mt-5 mb-5 w-11/12 h-12 inline-block lg:w-6/12 flex justify-center	",
            inputClassName: "w-full text-center pt-2 pb-2",
            min: 0,
                        maxLength: 10,
            required: false, 
            readOnly: !isAdmin ? true : false,
            helperText: {value: formik.errors.cost},
            //error:{value: checkFieldValidation(formik.errors.cost, formik.touched.cost)}, 
            value:{value: formik.values.cost},
            onChange: { value: (value) => handleCurrencyChange(formik, 'cost', value) },
            onBlur:{value: formik.handleBlur}, 
          }, 
          {
            name: "code", 
            type: "text", 
            order: 1,
            labelText:"Código", 
            controlClasses: "w-full md:w-8/12",
            labelClassName: "inline w-4/12 mt-2",
            inputContainerClassName: "mt-5 mb-5 w-11/12 h-12 inline-block lg:w-6/12 flex justify-center	",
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
            inputContainerClassName: "mt-5 mb-5 w-11/12 h-12 inline-block lg:w-6/12 flex justify-center	",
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
      className: "w-full ",
      containerClassName: 'pt-20',
      order: 2
    },
    
  ];

  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de eliminar el ingrediente "${state.name}" ?`,
      order: 1,
    }
  ]

  const checkForm=()=>{
  
    if((!formik.values.name || formik.values.name==='') || (!formik.values.code || formik.values.code==='')  || (!formik.values.category ||formik.values.category==="Selecciona una opción") || (!formik.values.presentation ||formik.values.presentation==="Selecciona una opción") ){
        return false
    }else{
     
        return true
    }
}


  if (state.add) {
    modalComponent = (<IngredientsComponent show={showModal} containerClasses={modalContainerClasses} onClose={onClose} setShowModal={setShowModal} ></IngredientsComponent>)
  }
  else if (state.edit) {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      containerClasses={modalContainerClasses}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalItems}>
        </Container>}
      title={modalTitle}
      icon={modalIcon}
      background={modalIconBackground}
      acceptIsActive={checkForm()}
      onSubmit={submitIngredient}></Modal>
  }
  else {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      title={modalTitle}
      icon={modalDeleteIcon}
      background={modalIconDeleteBackground}
      onSubmit={submitIngredient}
      acceptIsActive={true}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalDeleteItems}>
        </Container>}
    ></Modal>
  }
  return (
    <>
      <Head>
        <title>{companyName}-{ingredientsTitle}</title>
      </Head>
      <LayoutMain>
      <div className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
      //className=" container mx-auto h-full overflow-y-auto pb-12"
      >
            <Container
              items={[
                  {
                    type: "masterView",
                    title:title,
          items:items,
          headers:isMd?[
            {
              field: 'name', headerName: 'Nombre', editable: false,
              renderHeader: (params) => (
                <strong>
                  {'Nombre'}
                </strong>
              ),
              align:'center',
              align:'center',
              headerAlign: 'center',
              flex: 0.80,
              cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
            },
        
            
            {
              field: 'quantity', headerName: 'Cantidad', editable: false,
              renderHeader: (params) => (
                <strong>
                  {'Cantidad'}
                </strong>
              ),
              align:'center',
              headerAlign: 'center',
              flex: 0.80,
              type: "number",
              cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
            },
            {
              field: "cost",
              headerName: "Precio",
              editable: false,
              renderHeader: (params) => <strong>{"Precio"}</strong>,
              valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
              align:'center',
              headerAlign: 'center',
              flex: 0.80,
              type: "number",
              cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
            },  
            {
              field: "isActive",
              headerName: "isActive",
              editable: false,
              renderHeader: (params) => <strong>{"Estado"}</strong>,
              cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
              
              valueFormatter: (params) =>params.row?.isActive?'Activa':'Inactiva',
              align:'center',
              headerAlign: 'center',
              flex: 0.80,
              type: "number",
            },
            {
              field: "code",
              headerName: "Código",
              editable: false,
              renderHeader: (params) => <strong>{"Código"}</strong>,
              //valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
              headerAlign: "center",
              align:'center',
              flex: 0.80,
              type: "number",
              cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
            },
            {
              field: 'actions', headerName: '', headerClassName: 'hideColumn', editable: false, disableClickEventBubbling: true, sortable: false,
              renderHeader: (params) => <strong> {'Acciones'}</strong>,
              align:'center',
              headerAlign: 'center',
              flex: 0.50,
              disableColumnMenu: true,
              cellClassName:(params)=>params.row?.isActive?null:'promotionStatus',
              renderCell: (params) => {
                return (
                  <div className="d-flex justify-content-between align-items-center" className={"cursor-pointer"}>
                    <EditIcon className={"text-green-800 mr-4"} onClick={() => handleEdit(params)} />
                    {!isAdmin ? null : <DeleteOutlineOutlinedIcon className={"text-red-400"} onClick={() => handleDelete(params)} />}
                  </div>
                );
              }
            }
          ]:headers,
          pageSize:pageSize,
          rowsPerPageOptions:rowsPerPageOptions,
          checkboxSelection:checkboxSelection,
          disableSelectionOnClick:disableSelectionOnClick,
          density:density,
          handleAdd:handleAdd,
          isLoading:isLoading,
          handleDelete:handleDelete,
          handleEdit:handleEdit,
          showMobileSlider:true,
          showSearcher:true,
          showDataGrid:true,
                  },        
              ]}
            />

            </div>
      
        {modalComponent}
        <Footer></Footer>
      </LayoutMain>

    </>
  );
};
export default ingredients;

