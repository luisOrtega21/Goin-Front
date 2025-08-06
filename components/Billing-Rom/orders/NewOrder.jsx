import { useState, useEffect, useCallback,useReducer } from "react";
import Modal from "react-responsive-modal";

import SearchProducts from "./SearchProducts";
import Container from "../../Containers/Container";
import useProducts from "../../../repositories/useProducts";
import currencyFormatter from "../../../utils/formats/currencies/col";
import EditIcon from "@material-ui/icons/Edit";
import DeleteOutlineOutlinedIcon from "@material-ui/icons/DeleteOutlineOutlined";
import WarningIcon from "@material-ui/icons/Warning";
import { useLongPress } from "use-long-press";
import { BASE_URL_PRODUCTS_SERVICE } from "../../../config/variables";
import { TextField } from "@material-ui/core";
import { useOrders } from "../../../repositories/useOrders";
import useTables from "../../../repositories/useTables";
import TextMobileStepper from "../../Stepper/MobileStepper";
import Tooltip from '@material-ui/core/Tooltip';
import useMediaQuery from '../../../hooks/useMediaQuery'
import {capitalize} from '../../../utils/commonFunctions'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { Formik, useFormik } from 'formik';
import { getValidDateFormat,checkFieldValidation } from "../../../utils/commonFunctions";
import useBilling from "../../../repositories/useBilling";
import ClientComponent from "../../ClientComponent/ClientComponent";
import useClients from "../../../repositories/useClients";

const initialState = {
  initialDate: getValidDateFormat(new Date()),
  endDate: getValidDateFormat(new Date()), 
  number: 0,
  wayToPay:0,
  tableNumber:'',
  paymentStatus:0,
  documentType:0,
  invoiceSubTotal: 0,
  productIVA: 0,
  invoiceTotal: 0,
  firstName:'',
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

function NewOrder({
  name,
  children,
  className,
  showOrder,
  updateTables,
  marginTop = "11%",
  handleChangeStatusLongPress,
  table,
  setTotalOrder
}) {


  
  const isSm = useMediaQuery(' (min-width: 640px)');

  const [value,setValue]=useState([])
  const { products } = useProducts();
  const { updateStateTable } = useTables()
  const { createOrder, orders } = useOrders({ id: null })
  const {clients}=useClients()
  const {GetPaymentStatus,GetWayToPay,createBill}=useBilling({initial:null,end:null})
  const [editProduct,setEditProduct]=useState([])
  const [tabValue, setTabValue] = useState(null)
  const [Todos, setTodos] = useState([])
  const [open, setOpen] = useState(false);
  const [openSecondModal, setOpenSecondModal] = useState(false);
  const [openThirdModal, setOpenThirdModal] = useState(false);
  const [productsWithCategory, setProductsWithCategory] = useState([]);
  const [orderedProducts, setOrderedProducts] = useState([]);
  const [productsOrderbyCategory, setProductsOrderByCategory] = useState([]);
  const [productsSearchResults, setProductsSearchResults] = useState([]);
  const [productSearch, setProductSearch] = useState("");
  const [ingredientsChecked, setIngredientsChecked] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [salesPrice, setSalesPrice] = useState(0);
  const [modalTitle, setModalTitle] = useState("");
  const [modalDescription, setModalDescription] = useState("");
  const [productName, setProductName] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [isCreate, setIsCreate] = useState(false);
  const [isImage,setIsImage]=useState(false)
  const [isImageUrl,setIsImageUrl]=useState('')
  const [selectProductModal, setSelectProductModal] = useState(false);
  const [productIngredients, setProductIngredients] = useState([]);
  
  const [itemToDelete, setItemToDelete] = useState({});
  const [orderItems, setOrderItems] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  
  //FACTURACION STATES

  const [paymentMethods,setPaymentMethod]=useState([])
  const [paymentStatus,setPaymentStatus]=useState([])
  const [idOptions,setIdOptions]=useState([])
  const [showClientModal, setShowClientModal] = useState(false);

  const documentTypes = [
    { id: -1, name: "Seleccione una Opción" },
    { id: 0, name: "Cédula Ciudadania" },
    { id: 1, name: "Cédula Extranjeria" },
    { id: 2, name: "Pasaporte" },
  ]

  const openDot = Boolean(anchorEl);
  const modalDeleteIcon = (
    <WarningIcon style={{ color: "white", fontSize: 25 }}></WarningIcon>
  );
  const modalIconDeleteBackground =
    " flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10";
    const [state, dispatch] = useReducer(reducer, initialState)

    const formik = useFormik({
      initialValues: {
        initialDate: state.initialDate,
        endDate: state.endDate,
        documentNumber: state.documentNumber,
        documentType:state.documentType,
        fullName: state.fullName,
        totalOrder: state.totalOrder,
        discount: state.discount,
        wayToPay: state.wayToPay,
        paymentStatus:state.paymentStatus,
        tableNumber:state.tableNumber,
        invoiceSubTotal: state.invoiceSubTotal,
  productIVA: state.productIVA,
  invoiceTotal: state.invoiceTotal,
  clientId:state.clientId,
  email:state.email,

        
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


  const handleDelete = (params) => {
    setAnchorEl(null)
    setOpen(false);
    setIsDelete(true);
    setIsEdit(false);

    setIsCreate(false);
    setOpenSecondModal(true);
    const productName =
      params.row === undefined ? params.name : params.row.name;
    setItemToDelete(params.row);
    setModalTitle("Eliminar producto");
    setModalDescription(productName);
  };
  const handleEdit = (params) => {
    setAnchorEl(null)
    setOpen(false);
    setIsDelete(false);
    setIsCreate(false);
    setIsEdit(true);
    setOpenSecondModal(true);
    const productName = params.row === undefined ? params.name : params.row.name;
    setProductName(productName);
  };
  const handleAdd = () => {
    
    setIsCreate(true);
    setIsEdit(false);
    setIsDelete(false);
    setOpen(false);
    setOpenSecondModal(true);
  };

  const handleImage=(params)=>{
    setAnchorEl(null)
    setOpen(false);
    setIsDelete(false);
    setIsCreate(false);
    setIsEdit(false);
    setIsImage(true)
    setIsImageUrl(params.row.image)
    setOpenSecondModal(true);
    
  }
 
  const handleClickDot = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseDot = () => {
    setAnchorEl(null);
  };

  const headers = isSm?[
    {
      id: 1,
      field: "name",
      headerName: "Producto",
      editable: false,
      renderHeader: (params) => <strong>{"Productos"}</strong>,
      headerAlign: "center",
      align: 'center',
      flex: 0.8,
    },
    {
      id: 2,
      field: "quantitySelected",
      headerName: "Cantidad",
      editable: false,
      renderHeader: (params) => <strong>{"Cantidad"}</strong>,
      headerAlign: "center",
      align: 'center',
      flex: 0.8,
      type: "number",
    },
    {
      id: 3,
      field: "salePrice",
      headerName: "Precio",
      editable: false,
      renderHeader: (params) => <strong>{"Precio"}</strong>,
      valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
      headerAlign: "center",
      align: 'center',
      flex: 0.8,
      type: "number",
    },
    {
      id: 4,
      field: "image",
      headerName: "Imagen",
      editable: false,
      renderHeader: (params) => <strong>{"Imagen"}</strong>,
      headerAlign: "center",
      align: 'center',
      flex: 1,
      renderCell: (params) => {
        setEditProduct(params.row)
        return (
          <Tooltip title={params.row.description} arrow><img src={params.row.image} width="40%" className='rounded-sm '></img></Tooltip>
        );
      },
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
      flex: 0.5,
      disableColumnMenu: true,
      renderCell: (params) => {
        return (
          <div
            className="d-flex justify-content-between align-items-center"
            className={"cursor-pointer"}
          >
            <EditIcon
              className={"text-green-800 mr-4"}
              onClick={() => {
                handleEdit(params);
              }}
            />
            <DeleteOutlineOutlinedIcon
              className={"text-red-400"}
              onClick={() => handleDelete(params)}
            />
          </div>
        );
      },
    },
  ]:[
    {
      id: 1,
      field: "name",
      headerName: "Producto",
      editable: false,
      renderHeader: (params) =>{  <Tooltip title={params.row?.name} arrow><strong>{"Productos"}</strong></Tooltip>},
      renderCell:(params)=>{
        return(<div><strong>{params.row?.name}</strong><span className='text-sm m-1'>({params.row.quantitySelected})</span></div>)
      },
      headerAlign: "center",
      align: 'center',
      flex: 0.8,
    },
    {
      id: 2,
      field: "actions",
      headerName: "",
      editable: false,
      disableClickEventBubbling: true,
      sortable: false,
      headerClassName: "hideColumn",
      renderHeader: (params) => <strong>{"Acciones"}</strong>,
      headerAlign: "center",
      align: 'center',
      flex: 0.5,
      disableColumnMenu: true,
      renderCell: (params) => {
        
        return (
          <div>
          <Button
            id="basic-button"
            aria-controls="basic-menu"
            aria-haspopup="true"
            aria-expanded={openDot ? 'true' : undefined}
           onClick={handleClickDot}
          >
            <MoreHorizIcon>

            </MoreHorizIcon>
          </Button>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={openDot}
            onClose={handleCloseDot}
            MenuListProps={{
              'aria-labelledby': 'basic-button',
            }}
          >
            <div className='pr-6 pl-6 flex flex-col justify-center items-center'>
              <Tooltip title='Editar'   className='flex flex-row items-center' arrow><MenuItem className='flex flex-row items-center'  onClick={() => {
                handleEdit(params);
              }}><EditIcon
              className={"text-green-800  flex flex-row justify-center items-center"}
            /></MenuItem></Tooltip>
             <Tooltip title='Eliminar'   className='flex flex-row items-center' arrow><MenuItem onClick={() => handleDelete(params)}> <DeleteOutlineOutlinedIcon
              className={"text-red-400"}
             
            /></MenuItem></Tooltip>
             <Tooltip title='Ver imagen'   className='flex flex-row items-center' arrow><MenuItem onClick={()=>handleImage(params)}><PhotoCameraIcon></PhotoCameraIcon></MenuItem></Tooltip>
             </div>
          </Menu>
        </div>
          
          
        );
      },
    },
  ];
  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "standard";
  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de eliminar "${modalDescription}"?`,
      order: 1,
    },
  ];

  const bind = useLongPress(handleChangeStatusLongPress);

  const onOpenModal = () => {
    if (!showOrder || updateTables) return;
    setSelectProductModal(false);
    setOpenSecondModal(false);
    setOpen(true);
  };
  const handleToggle = (value) => () => {
    const exist = ingredientsChecked?.filter((item) => item.id == value.id);
    if (exist.length > 0) {
      setIngredientsChecked(
        ingredientsChecked?.filter((item) => item.id !== value.id)
      );
    } else {
      setIngredientsChecked([...ingredientsChecked, value]);
    }
  };
  const saveProductsAndCloseModal = () => {
    setOpenSecondModal(false);
    setOpen(true);
    setSelectedProducts([...orderedProducts]);
    setOrderItems(createOrderItems(orderedProducts));
  };
  const onCloseModal = () => {
    setOpen(false);
    setOrderedProducts([]);
    setIngredientsChecked([]);
    setSelectedProducts([]);
  };
  const onCloseOrderModal = () => {
  
    const newTodos={...Todos}
    
    const itemToCustom=newTodos.Todos?.map(eachItem=>{
      
     eachItem.checked=false
     eachItem.quantitySelected=null
     //quantitySelected=null
     return {...eachItem}
    })
   
   const newProductsWithCategory=[...productsWithCategory]
const changeProductCheck=productsWithCategory.map(eachItem=>{
  eachItem.checked=false
     eachItem.quantitySelected=null
     return {...eachItem}
})





    setOrderedProducts([])
    setIngredientsChecked([]);
    setSelectedProducts([]);
    //updateStateTable({ flatId: table.flatId, tableId: table.id, state: 'Free' })
    setTotalOrder(null)
    setOpen(false);
  };

  const closeSecondModal = () => {
    setOpenSecondModal(false);
    setIsEdit(false);
    setOpen(true);
  };
  const onCloseProductsModal = () => {
    
  
    if(selectedProducts.length>0){
      
      setSelectedProducts(selectedProducts)
      setOrderedProducts(selectedProducts)
    }else{
      
      const itemToCustom=Todos.Todos?.map(eachItem=>{
        
       eachItem.checked=false
       eachItem.quantitySelected=null
       
       return {...eachItem}
      })
      const newTodos={...Todos,Todos:itemToCustom}
     
     
      const changeProductCheck=productsWithCategory.map(eachItem=>{
        eachItem.checked=false
           eachItem.quantitySelected=null
           return {...eachItem}
      })
  
setProductsWithCategory(changeProductCheck)
      setSelectedProducts([])
    }
    setOpenSecondModal(false);
    setSelectProductModal(false);
    
    
    setOpen(true);

  };
  const onCloseDeleteModal = () => {
    setOpenSecondModal(false);
    setOpen(true);
    setIsEdit(false);
    setIsDelete(false);
    setIsCreate(false);
  };

  const onCloseImageModal=()=>{
    setOpenSecondModal(false);
    setOpen(true);
    setIsEdit(false);
    setIsDelete(false);
    setIsCreate(false);
    setIsImage(false);
  }
  useEffect(() => {
    if (!GetPaymentStatus  || !GetWayToPay  || !clients) return;

    state.tableNumber=table.number
    orderByCategories();
  }, [products,clients,GetWayToPay,GetPaymentStatus, orderByCategories]);

  const orderByCategories = useCallback(() => {


const optionsIdClients=clients?.map((option)=>{
  return option.documentNumber
})

const renamePaymentMethod=GetWayToPay?.map((payMeth)=>{
  const paymentMethod = {
    "Cash": "Efectivo",
    "Debit": "Debito",
    "Credit": "Credito",
    "Mixed":"Mixto"  
}
  return {id:payMeth.id,name:paymentMethod[payMeth.name]}

})
const renamePaymentStatus=GetPaymentStatus?.map((paySatus)=>{
  const PaymentStatus = {
    "PenditPayment": "Pendiente",
    "PaidOut": "Pago",
    "Canceled": "Cancelado",
 
}
  return {id:paySatus.id,name:PaymentStatus[paySatus.name]}

})
setIdOptions(optionsIdClients)
setPaymentMethod(renamePaymentMethod)
setPaymentStatus(renamePaymentStatus)   
   
    
  
    setTodos({})
    setProductsOrderByCategory({ });
  }, [products]);

  const deleteProductFromOrder = () => {
    const filteredItems = selectedProducts.filter(
      (product) => product.id !== itemToDelete.id
    );
    const item = productsWithCategory.findIndex(
      (product) => product.id === itemToDelete.id
    );
    productsWithCategory[item].checked = false;
    setOrderedProducts(filteredItems);
    setSelectedProducts(filteredItems);
    setOpenSecondModal(false);
    setOpen(true);
  };
  const deleteCheked = (item) => {
    const filteredItem = orderedProducts.filter(
      (checkedItem) => item.id !== checkedItem.id
    );

    setOrderedProducts(filteredItem);
    return;
  };

  const createOrderItems = (productSelected) => {
    let orderItems = []; 
    for(var j = 0; j < productSelected.length; j++){
      const prod = productSelected[j];
      for(var i = 0; i < prod.quantitySelected; i++)
      {
        const orderItem = 
        {
          id: i,
          productId: prod.id,
          quantity: 1,
          customization: '',
          orderIngredients: [],
          additionalProducts: [],
          name: prod.name,
          salePrice: prod.salePrice,
          image: prod.image,
          checkedAll: false
        }
        orderItems.push(orderItem);
      }
    }

    return orderItems;
  }

  const handleItemsSelected = (item, currentValue, e) => {
    item.quantitySelected = currentValue;


  //setTodos(newTodos)
  
    if (e) {
      if (e.target.id === "plus") {
        const prevValue = Number(e.target.name);
        item.quantitySelected = prevValue + 1;
      }
      if (e.target.id === "minour") {
        const prevValue = Number(e.target.name);
        item.quantitySelected = prevValue - 1;
      }
      if (
        (e.target.tagName === "path" && e.type === "click") ||
        e.target.id === "delete"
      ) {
        deleteCheked(item);
      }
      if (e.type === "focus") {
        item.quantitySelected = "";
      }
      if (e.type === "blur" && item.quantitySelected === 0) {
        item.quantitySelected = 1;
      }
    }

const itemToCustom=Todos.Todos?.findIndex(eachItem=>eachItem.id === item.id)
Todos.Todos[itemToCustom]?.quantitySelected=item.quantitySelected
const changeProductQuantity=productsWithCategory.findIndex(eachItem=>eachItem.id === item.id)
productsWithCategory[changeProductQuantity].quantitySelected=item.quantitySelected

    let ingredientsCopy = [...orderedProducts];
    const ingredientChecked = ingredientsCopy.filter(
      (ingredient) => ingredient.id === item.id
    );
    if (ingredientChecked.length > 0) {
      const ingredientIndex = ingredientsCopy.indexOf(ingredientChecked[0]);
      let temp_ingredient = { ...ingredientsCopy[ingredientIndex] };
      temp_ingredient.checked = true;
      temp_ingredient.quantitySelected = item.quantitySelected;
      ingredientsCopy[ingredientIndex] = temp_ingredient;
      setOrderedProducts(ingredientsCopy);
    } else {
      setOrderedProducts([...orderedProducts, item]);
    }
  };

  const handleFinalAmount = (total) => {
    setSalesPrice(total);
  };
  const eachQuantityCost = orderedProducts.map((ingredients) => {
    return (
      ingredients.quantitySelected * ingredients.cost ||
      ingredients.quantitySelected * ingredients.salePrice
    );
  });

  if (eachQuantityCost.length > 0) {
    const costs = eachQuantityCost?.reduce((a, b) => a + b);
  }
  const changeTab=(newValue)=>{
   
    setTabValue(newValue)
  }
  const changeTabAutomatic = (newValue) => {
   
    const finalGroup = Object.keys(productsOrderbyCategory).map((key) => productsOrderbyCategory[key]);
    const allProductsTab = finalGroup.length - 1
    setTabValue(allProductsTab)
  }
  const handleSearch = (e) => {
    const filteredItems = Todos.Todos.filter(
      (item) => (item.name?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, "")))
    );
    if (e.target.value === "") {
      setProductsOrderByCategory(Todos);
    } else {
      setProductsOrderByCategory({ ...productsOrderbyCategory, Todos: filteredItems });
    }
  };
  const handleCustomization=(e,item)=>{
    const newOrderItems=[...orderItems]
    const itemToCustom=orderItems.findIndex(orderitem=>orderitem.id === item.id && orderitem.productId===item.productId)
    newOrderItems[itemToCustom].customization=e.target.value
    setOrderItems(newOrderItems)    
  }

  const handleIngredientsChecked = (ingredient, orderItemId) => {
    const ingredientToRemove = { Id: ingredient.ingredientId }
    const orderItemsCopy = [...orderItems]
    const orderItemToUpdate = orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.productId === ingredient.productId)
    const orderIngredientsCopy = [...orderItemToUpdate["orderIngredients"]]
    const index = orderIngredientsCopy.indexOf(orderIngredientsCopy.find((ing) => ing.Id === ingredient.ingredientId));
    if(index !== -1)
    {
      orderIngredientsCopy.splice(index, 1);
    }
    else 
    {
      orderIngredientsCopy.push(ingredientToRemove);
    }
    const orderItemsIndex = orderItemsCopy.indexOf(orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.productId === ingredient.productId))
    orderItemsCopy[orderItemsIndex]["orderIngredients"] = orderIngredientsCopy;
    setOrderItems(orderItemsCopy)
  
  }

  const handleAdditionChecked = (product, orderItemId, productName) => {
    const productToAdd = { Id: product.id }
    const orderItemsCopy = [...orderItems]
    const orderItemToUpdate = orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.name === productName)
    const orderProductsCopy = [...orderItemToUpdate["additionalProducts"]]
    const index = orderProductsCopy.indexOf(orderProductsCopy.find((prod) => prod.Id=== product.id));
    if(index !== -1)
    {
      orderProductsCopy.splice(index, 1);
    }
    else 
    {
      orderProductsCopy.push(productToAdd);
    }
    const orderItemsIndex = orderItemsCopy.indexOf(orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.name === productName))
    orderItemsCopy[orderItemsIndex]["additionalProducts"] = orderProductsCopy;
    setOrderItems(orderItemsCopy)
  }

  const handleCheckedAll=(ingredient, orderItemId) =>
  {
    const orderItemsCopy = [...orderItems];
    if(ingredient.checkedAll){
      orderItemsCopy = orderItemsCopy.map((item)=> {
        let itemC = {...item}
        if(itemC.productId === ingredient.productId)
        {
          itemC.checkedAll = false;
          return {...itemC}
        }else 
        {
          return {...itemC}
        }
      })  
    }
    else 
    {
      orderItemsCopy = orderItemsCopy.map((item)=> {
        let itemCopy = {...item}
        if(itemCopy.productId === ingredient.productId)
        {
          const additionals = ingredient.additionalProducts?.filter((ad) => ad.checked)?.map((ap) => {
            const newObject = { Id: ap.id}
            return newObject;
          })
  
          const ingredients = ingredient.orderIngredients?.map((i) => {
            const newObject = { Id: i.Id }
            return newObject;
          })
  
          itemCopy.additionalProducts = additionals;
          itemCopy.orderIngredients = ingredients;
          itemCopy.name = ingredient.name;
          itemCopy.customization = ingredient.customization;
          itemCopy.checkedAll = true;
        }
        return itemCopy;
      })
    }
    setOrderItems(orderItemsCopy);
  }

  const getOrderItemsWithQuantity = () => {
   
    let result = [];
    let currentItem;
    for(var i = 0; i < orderItems.length; i++){
      const copyOrderItem = {...orderItems[i]};
      if(i === 0)
      {
        currentItem = copyOrderItem;
        result.push(currentItem);
        continue;
      }

      if(copyOrderItem.productId === currentItem.productId){
        const index = result.findIndex((item) => item.productId === currentItem.productId)
        result[index].quantitySelected = result[index].quantitySelected + 1; 
      }
      else 
      {
        result.push(copyOrderItem);
        currentItem = copyOrderItem;
      }
    }
    return result;
  }

  const findPropertyByName=(arr,valueToFind)=>{
    const {id}=arr.find((arrValue)=>arrValue.name===valueToFind)
    return id
  }

  const handleCreateOrder = () => {
    //const orderItemsWithQuantity = getOrderItemsWithQuantity();
    setTotalOrder(salesPrice)
    setOpen(false)
 

    createBill({
     
       tableNumber:formik.values.tableNumber,
        paymentStatus:findPropertyByName(paymentStatus,formik.values.paymentStatus),
        wayToPay: findPropertyByName(paymentMethods,formik.values.wayToPay),
        total:formik.values.total,
        date:formik.values.endDate,
        invoiceSubTotal:formik.values.invoiceSubTotal,
        productIVA:formik.values.productIVA,
        invoiceTotal:formik.values.invoiceTotal,
        clientId:formik.values.clientId,
        client: {
       
          firstName:formik.values.firstName,
          lastName:formik.values.lastName,
          documentType:findPropertyByName(documentTypes,formik.values.documentType),
          documentNumber:formik.values.documentNumber,
          email:formik.values.email,
          phoneNumber:formik.values.phoneNumber,
          address:formik.values.address
        },
      
    })
  }

  let modalComponent;
  const [change, setChange] = useState(0);
  const handleNext = () => {
    setChange(change + 1);
  };
  const handleBack = () => {
    setChange(change - 1);
  };

  const resetCustomization=()=>{
    const resetItems=orderItems.map(item=>{
      item.customization=''
      item.orderIngredients=[]
      item.additionalProducts=[]
      item.checkedAll=false
      return {...item}
    })
    setOrderItems(resetItems)
    onCloseDeleteModal()
  }

  const createClient = () => {
    const payload = {
        isAdd: state.isAdd,
        isEdit: state.isEdit,
        isDelete: state.isDelete,
        createClient: true
    }
    dispatch({ type: "createClient", payload: payload });
    setOpen(false);
    setShowClientModal(true);
}
const handleAutoComplete=(e,value)=>{
  formik.setFieldValue('documentNumber',value)
  
 const autoCompleteForm=clients.find((client)=>client.documentNumber===value)

formik.setFieldValue('email',autoCompleteForm?.email)

}

  const billingFormItems = [
    {
      type: '',
      containerItems: [
          {
              type: "paragraph",
              value: "Completa los campos del cliente.",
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
      className: 'flex flex-row justify-between	items-center',
  },
    {
        name: "billingForm",
        type: "horizontalForm",
        formItems: [
         
            
            {
                name: "fullName",
                type: "text",
                order: 2,
                labelText: "Nombre",
                labelClassName: "inline w-4/12 mt-2",
                inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                inputClassName: "w-full",
                controlClasses: 'w-full md:w-8/12',
                minLength: 2,
                maxLength: 10,
                required: true,
                readOnly: false,
                helperText: { value: formik.errors.fullName },
                error: { value: checkFieldValidation(formik.errors.fullName, formik.touched.fullName) },
                value: { value: formik.values.fullName },
                onChange: { value: formik.handleChange },
                onBlur: { value: formik.handleBlur },
            },
            {
              name: "lastName",
              type: "text",
              order: 2,
              labelText: "Apellidos",
              labelClassName: "inline w-4/12 mt-2",
              inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
              inputClassName: "w-full",
              controlClasses: 'w-full md:w-8/12',
              minLength: 2,
              maxLength: 10,
              required: true,
              //readOnly: readOnly,
              helperText: { value: formik.errors.lastName },
              error: { value: checkFieldValidation(formik.errors.lastName, formik.touched.lastName) },
              value: { value: formik.values.lastName},
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "documentNumber",
              type: "inputAutoComplete",
              order: 1,
              labelText: "Número de Identificación",
              labelClassName: "inline w-4/12 mt-2",
                    inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                    inputClassName: "w-full",
                    controlClasses: 'w-full md:w-8/12',
              minLength: 2,
              maxLength: 10,
              required: true,
              //readOnly: readOnly,
            options:idOptions,
              helperText: { value: formik.errors.documentNumber },
              error: { value: checkFieldValidation(formik.errors.documentNumber, formik.touched.documentNumber) },
              value: formik.values.documentNumber ,
              onChange: (e, value) => handleAutoComplete(e,value) ,
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "documentType",
              type: "select",
              order: 1,
              labelText:'Tipo de identificacion',
              labelClassName: "inline w-4/12 mt-2",
                inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
                inputClassName: "w-full",
                controlClasses: 'w-full md:w-8/12',
              minLength: 2,
              maxLength: 10,
              required: true,
              //readOnly: readOnly,
              helperText: { value: formik.errors.documentType },
              error: { value: checkFieldValidation(formik.errors.documentType, formik.touched.documentType) },
              options: documentTypes,
              value:  formik.values.documentType,
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            
            {
              name: "email",
              type: "text",
              order: 2,
              labelText: "Email",
              labelClassName: "inline w-4/12 mt-2",
              inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block noCapitalize md:w-6/12	",
              inputClassName: "w-full noCapitalize",
              controlClasses: 'w-full md:w-8/12',
              minLength: 2,
              maxLength: 30,
              required: true,
              //readOnly: readOnly,
              helperText: { value: formik.errors.email },
              error: { value: checkFieldValidation(formik.errors.email, formik.touched.email) },
              value: { value: formik.values.email },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
       
            {
              name: "phoneNumber",
              type: "text",
              order: 2,
              labelText: "Número de Contacto",
              labelClassName: "inline w-4/12 mt-2",
              inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
              inputClassName: "w-full",
              controlClasses: 'w-full md:w-8/12',
              minLength: 2,
              maxLength: 10,
              required: true,
              //readOnly: readOnly,
              format: "",
              helperText: { value: formik.errors.phoneNumber },
              error: { value: checkFieldValidation(formik.errors.phoneNumber, formik.touched.phoneNumber) },
              value: { value: formik.values.phoneNumber },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
            },
            {
              name: "adress",
              type: "text",
              order: 2,
              labelText: "Direccion",
              labelClassName: "inline w-4/12 mt-2",
              inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
              inputClassName: "w-full",
              controlClasses: 'w-full md:w-8/12',
              minLength: 2,
              maxLength: 10,
              required: true,
              //readOnly: readOnly,
              format: "",
              helperText: { value: formik.errors.adress },
              error: { value: checkFieldValidation(formik.errors.adress, formik.touched.adress) },
              value: { value: formik.values.adress },
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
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
      value: "Selecciona el medio de pago.",
      className: "w-full"
  },
      {
        name: "totalOrder",
        type: "number",
        order: 5,
        labelText: "Total a Pagar",
        labelClassName: "inline w-4/12 mt-2",
        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
        inputClassName: "w-full",
        controlClasses: 'w-full md:w-8/12',
        minLength: 2,
        maxLength: 10,
        required: true,
        readOnly: false,
        helperText: { value: formik.errors.totalOrder },
        error: { value: checkFieldValidation(formik.errors.totalOrder, formik.touched.totalOrder) },
        value: { value: formik.values.totalOrder },
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
    },
    {
        name: "discount",
        type: "number",
        order: 5,
        labelText: "Descuento",
        labelClassName: "inline w-4/12 mt-2",
        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
        inputClassName: "w-full",
        controlClasses: 'w-full md:w-8/12',
        minLength: 2,
        maxLength: 10,
        required: true,
        readOnly: false,
        helperText: { value: formik.errors.discount },
        error: { value: checkFieldValidation(formik.errors.discount, formik.touched.discount) },
        value: { value: formik.values.discount },
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
    },
      {
          name: "wayToPay",
          type: "select",
          order: 5,
          labelText: "Efectivo",
          labelClassName: "inline w-4/12 mt-2",
          inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
          inputClassName: "w-full",
          controlClasses: 'w-full md:w-8/12',
          options:paymentMethods,
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          helperText: { value: formik.errors.wayToPay },
          error: { value: checkFieldValidation(formik.errors.discount, formik.touched.wayToPay) },
          value:formik.values.wayToPay ,
          onChange: { value: formik.handleChange },
          onBlur: { value: formik.handleBlur },
      },
      {
        name: "paymentStatus",
        type: "select",
        order: 5,
        labelText: "Estado",
        labelClassName: "inline w-4/12 mt-2",
        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
        inputClassName: "w-full",
        controlClasses: 'w-full md:w-8/12',
        options:paymentStatus,
        minLength: 2,
        maxLength: 10,
        required: true,
        readOnly: false,
        helperText: { value: formik.errors.paymentStatus },
        error: { value: checkFieldValidation(formik.errors.discount, formik.touched.paymentStatus) },
        value:formik.values.paymentStatus ,
        onChange: { value: formik.handleChange },
        onBlur: { value: formik.handleBlur },
    },
      
  ]
},

]

const handleClean = () => {
  //setIngredientsSelected([])
  //setSalesPrice(0)
}

  if (isEdit) {
    modalComponent = (
      <Modal
        open={openSecondModal}
        onClose={onCloseDeleteModal}
        styles={{ modal: { padding: 0, margin: 0, marginTop: "8%" } }}
        classNames={{
          modal: "inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle w-full md:w-4/5"
        }}
      >
      <TextMobileStepper  items={orderItems} 
                          name={productName} 
                          handleIngredientsChecked={handleIngredientsChecked}
                          handleAdditionChecked={handleAdditionChecked}
                          handleCustomization={handleCustomization}
                          handleCheckedAll={handleCheckedAll}
                          
                          ></TextMobileStepper>
                          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                 onClick={onCloseDeleteModal}
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
                > Guardar </button>
                <button
                  onClick={resetCustomization}
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                > Cancelar </button>
              </div>
      </Modal>
    );
  } else if (isDelete) {
    modalComponent = (
      <Modal
        open={openSecondModal}
        onClose={onCloseDeleteModal}
        styles={{ modal: { padding: 0, margin: 0, marginTop: "20%" } }}
        classNames={{
          modal: "inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle w-full md:w-4/5",
        }}
      >
        <div className="flex items-center pt-6 pl-6 pr-6	">
          <div className=" flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10">
            <WarningIcon style={{ color: "white", fontSize: 25 }}></WarningIcon>
          </div>

          <h3 className="m-2">Eliminar Producto</h3>
        </div>
        <Container
          containerClassName="w-full mt-4 pb-6 pl-6 pr-6 text-center"
          items={modalDeleteItems}
        ></Container>
        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button
            onClick={deleteProductFromOrder}
            type="button"
            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Eliminar
          </button>
          <button
            onClick={onCloseDeleteModal}
            type="button"
            className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Cancelar
          </button>
        </div>
      </Modal>
    );
  }else if (state.createClient) {
  
    modalComponent = (
      <Modal
        open={showClientModal}
        onClose={()=>{setShowClientModal(false)
        setOpen(true)}}
        styles={{ modal: { padding: 30, margin: 0, marginTop } }}
        classNames={{
          modal: "w-screen font-nexa rounded",
        }}
      >
<ClientComponent></ClientComponent>
      </Modal>
    );
  }else if(isImage) {
    modalComponent = (
      <Modal
        open={openSecondModal}
        onClose={onCloseImageModal}
        styles={{ modal: { padding: 0, margin: 0, marginTop: "20%",background:'transparent',boxShadow:'unset' } }}
        classNames={{
          modal: "inline-block align-bottom bg-transparent rounded-lg text-left overflow-hidden transform transition-all sm:my-8 sm:align-middle w-full md:w-4/5",
        }}
      >
        <div className='flex flex-row justify-center items-center bg-transparent'><img src={isImageUrl}></img></div>
        
      </Modal>)
  }
  return (
    <div className="font-nexa">
      <div {...bind} onClick={onOpenModal} className={className}>
        {children}
      </div>
      {modalComponent}
      <>
        <Modal 
          open={open} 
          onClose={onCloseOrderModal}
          styles={{ modal: { padding: 30, margin: 0, marginTop:'8%'} }}
          classNames={{
            modal: "w-screen font-nexa rounded",
          }}>
        <Container
            items={[
              {
                  type: "stepper",
                  steps: ["Datos del Cliente", "Medios de pago"],
                  step1: { items: billingFormItems },
                  step2: { items: stepTwoItems },
                  error:
                      formik.errors.name ||
                          formik.errors.salesPrice ||
                          formik.errors.description
                          ? true
                          : false,
                          customFunctionInBack: handleClean
                
              },
          ]}
          />
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  onClick={handleCreateOrder}
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
                > Guardar </button>
                <button
                  onClick={onCloseOrderModal}
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                > Cancelar </button>
              </div>
        </Modal>
      </>
    </div>
  );
}

export default NewOrder;
