import { useState, useEffect, useCallback } from "react";
import Modal from "react-responsive-modal"; 
import SearchProducts from "./SearchProducts";
import Container from "../../Containers/Container";
import useProducts from "../../../repositories/useProducts";
import currencyFormatter from "../../../utils/formats/currencies/col";
import EditIcon from "@material-ui/icons/Edit";
import DeleteOutlineOutlinedIcon from "@material-ui/icons/DeleteOutlineOutlined";
import WarningIcon from "@material-ui/icons/Warning";
import { useLongPress } from "use-long-press";
import { BASE_URL_ORDERS_SERVICE, BASE_URL_PRODUCTS_SERVICE } from "../../../config/variables";
import { TextField } from "@material-ui/core";
import { useOrders } from "../../../repositories/useOrders";
import useTables from "../../../repositories/useTables";
import TextMobileStepper from "../../Stepper/MobileStepper";
import Tooltip from '@material-ui/core/Tooltip';
import useMediaQuery from '../../../hooks/useMediaQuery'
import {capitalize, groupProductsByCategory} from '../../../utils/commonFunctions'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import {useCookie} from '../../../hooks/useStorage';
import HideImageIcon from '@mui/icons-material/HideImage';
import { async } from "rxjs";
import { SettingsInputAntennaSharp } from "@mui/icons-material";
import { each } from "lodash";
import { CircularProgress } from '@material-ui/core';

function NewOrder({
  name,
  children,
  className,
  showOrder,
  updateTables,
  marginTop = "11%",
  handleChangeStatusLongPress,
  table,
  setTotalOrder,
  OldOrderProducts,
  myOrder,
  order,
  refetchOrders,
  resetShowOrder
}) {
  const [token] = useCookie({key: 'goin-token'})
  const [permissions,setPermissions]=useState(false)
  const [OldOrders, setOldOrders]=useState([])
  const [open, setOpen] = useState(false);
  const isSm = useMediaQuery(' (min-width: 640px)');
  const [value,setValue]=useState([])
  const { products,loadingAllProducts } = useProducts();
  const [selectedProducts, setSelectedProducts] = useState([]);
  const { updateStateTable } = useTables()
  const { createOrder,updateOrder } = useOrders({ id: null })
  const [editProduct,setEditProduct]=useState([])
  const [tabValue, setTabValue] = useState(0)
  const [openSecondModal, setOpenSecondModal] = useState(false);
  const [productsWithCategory, setProductsWithCategory] = useState([]);
  const [orderedProducts, setOrderedProducts] = useState([]);
  const [productsOrderbyCategory, setProductsOrderByCategory] = useState([]);
  const [ingredientsChecked, setIngredientsChecked] = useState([]);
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
  
  const [itemToDelete, setItemToDelete] = useState({});
  const [orderItems, setOrderItems] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [pendingIngredients, setPendingIngredients] = useState([]);
  const [pendingAdditionalProducts, setPendingAdditionalProducts] = useState([]);
  const [pendingOrderItemCustomization, setPendingOrderItemCustomization] = useState([]);
  const [pendingApplyAll, setPendingApplyAll] = useState([]);
  const [eachQuantityCost, setEachQuantityCost] = useState([]);
  const openDot = Boolean(anchorEl);
  const [orderLoading,setOrderLoading] = useState(true);
  const [showNoIngredientsSelected, setShowNoIngredientsSelected] = useState(false);
  const [noIngredientsSelectedMessage] = useState(<p className="text-red-400">Por favor selecciona uno o más ingredientes</p>)
const [selectedProductOnMobile,setSelectedProductOnMobile]=useState({})

  const handleDelete = (params, e) => {
    e.stopPropagation();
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

  const handleEdit = (params, e) => {
    e.stopPropagation();
    setAnchorEl(null)
    setOpen(false);
    setIsDelete(false);
    setIsCreate(false);
    setIsEdit(true);
    setOpenSecondModal(true);
    const productName = params.row === undefined ? params.name : params.row.name;
    setProductName(productName);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    setIsCreate(true);
    setIsEdit(false);
    setIsDelete(false);
    setOpen(false);
    setOpenSecondModal(true);
  };

  const handleImage=(params, e) => {
   
    e.stopPropagation();
    setAnchorEl(null)
    setOpen(false);
    setIsDelete(false);
    setIsCreate(false);
    setIsEdit(false);
    setIsImage(true)
    setIsImageUrl(params.row.image)
    setOpenSecondModal(true);
  }
 
  const handleClickDot = (event,params) => {
  
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedProductOnMobile(params)
    if(params.row.active===false || params.row.hasOwnProperty('active')===false){
      setPermissions(false)
    }else{
      setPermissions(true)
    }
  };

  const handleCloseDot = (event) => {
    event.stopPropagation();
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
      sortable:false,
      renderHeader: (params) => <strong>{"Imagen"}</strong>,
      headerAlign: "center",
      align: 'center',
      flex: 1,
      renderCell: (params) => {

        setEditProduct(params.row)
        return (
          <Tooltip title={params.row.description} arrow>{params.row.image?<img src={params.row.image} width="40%" className='rounded-sm '></img>:<HideImageIcon />}</Tooltip>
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
        let disabled
        let disabledDelete
        if(params.row.active){
          disabled="text-green-800"
          disabledDelete="text-red-400"
        }else{
          disabledDelete="masterView-actions-button-color pointer-events-none"
          disabled="masterView-actions-button-color pointer-events-none"
        }
          return (
            <div
              className="d-flex justify-content-between align-items-center"
              className={"cursor-pointer"}
              onClick={(e) => e.stopPropagation()}
            >
              <EditIcon
                className={disabled}
                onClick={(e) => {
                  handleEdit(params, e);
                }}
              />
              <DeleteOutlineOutlinedIcon
                className={disabledDelete}
                onClick={(e) => handleDelete(params, e)}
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
              onClick={(event)=>handleClickDot(event,params)}
            >
            <MoreHorizIcon></MoreHorizIcon>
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
              {permissions===true?<div className='pr-6 pl-6 flex flex-col justify-center items-center'>
             <MenuItem className={` flex flex-row items-center`}  onClick={(e) => {
                  handleEdit(selectedProductOnMobile, e);
                }}><EditIcon
                className={`text-green-800 flex flex-row justify-center items-center`}
              /></MenuItem>
               <MenuItem  onClick={(e) => handleDelete(selectedProductOnMobile, e)}> <DeleteOutlineOutlinedIcon
                className={` text-red-400`}
               
              /></MenuItem>
               <MenuItem  onClick={(e)=>handleImage(selectedProductOnMobile, e)}><PhotoCameraIcon ></PhotoCameraIcon></MenuItem>
               </div>:<div className='pr-6 pl-6 flex flex-col justify-center items-center pointer-events-none'>
             <MenuItem className={` flex flex-row items-center`}  onClick={(e) => {
                  handleEdit(params, e);
                }}><EditIcon
                className={`text-green-800 flex flex-row justify-center items-center opacity-50`}
              /></MenuItem>
               <MenuItem className="pointer-events-none" onClick={(e) => handleDelete(params, e)}> <DeleteOutlineOutlinedIcon
                className={` text-red-400 opacity-50`}
               
              /></MenuItem>
               <MenuItem className="pointer-events-none" onClick={(e)=>handleImage(params, e)}><PhotoCameraIcon className={`  opacity-50`}></PhotoCameraIcon></MenuItem>
               </div>}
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
    //if (!showOrder || updateTables) return;
    setSelectProductModal(false);
    setOpenSecondModal(false);
    setOpen(true);
  };

  useEffect(() => {
    setEachQuantityCost(getTotalOrderByProducts());
  }, [productsWithCategory])

  useEffect(() => {
    setEachQuantityCost(getTotalOrder(selectedProducts));
  }, [selectedProducts])

  const getTotalOrderByProducts = () => {
    let total = productsWithCategory.filter((pr) => pr.checked && pr.category === "Todos")
    .map((product) => {
      return (
        product.quantitySelected * product.cost ||
        product.quantitySelected * product.salePrice
      );
    });
    return total
  }

  const getTotalOrderBySelectedProducts = () => {
    let total = selectedProducts.map((product) => {
        return (
          product.quantitySelected * product.cost ||
          product.quantitySelected * product.salePrice
        );
      });
    return total
  }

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

  const saveProductsAndCloseModal = async (e) => {
    e.stopPropagation();
    setIsCreate(false);
    setOpenSecondModal(false);
    setOpen(true);
    let orderProducts = productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos")
    orderProducts = orderProducts.map((op) => {
      debugger;
      //const count = orders.orderItems?.filter((ooi) => ooi.productId === op.productId)?.length;
      const count = orderItems?.filter((ooi) => ooi.productId === op.id && ooi.old)?.length;
      if(count){
        if(op?.quantitySelected > count){
          op.active = true;
        }else{
          op.active = false;
        }
      }
      if(op.productType.name === "Adicionales"){
        op.active = false;
      }
      return op;
    })

    setOrderItems(await createOrderItems(orderProducts));
    orderProducts = orderProducts.map((op) => {
      //Get ParentId from OrderItems
      const orderItemWithParentId = orderItems?.filter((ooi) => ooi.productId === op.id);
      if(orderItemWithParentId.length > 0){
        orderItemWithParentId.forEach(element => {
          if((element.parentId !== null && element.parentId !== undefined && element.parentId != "00000000-0000-0000-0000-000000000000") || element?.productType?.name === "Adicionales"){
            op.active = false;
          }
        });
      }
      return op;
    })
    setSelectedProducts([...orderProducts]);
  };

  const onCloseModal = () => {
    setOpen(false);
    setOrderedProducts([]);
    setIngredientsChecked([]);
    setSelectedProducts([]);
  };

  const onCloseOrderModal = (e) => {
    debugger;
    if(orderItems?.filter((oi) => oi.old)?.length > 0){
      updateStateTable({ flatId: table.flatId, tableId: table.id, state: 'Busy' }) 
    }
    else
    {
      updateStateTable({ flatId: table.flatId, tableId: table.id, state:'Free' })
      setSelectedProducts([]);
      setTotalOrder(null)
    }
    setOpen(false);
    resetShowOrder();
  };

  const closeSecondModal = () => {
    setOpenSecondModal(false);
    setIsEdit(false);
    setOpen(true);
  };

  const onCloseProductsModal = (e) => {
    e.stopPropagation();
    let productsWithCategoryCopy = [...productsWithCategory]
    if(selectedProducts.length <= 0){
      productsWithCategoryCopy = productsWithCategoryCopy.map((pdwc) => ({
        ...pdwc,
        checked: false,
        quantitySelected: 0
      }))
    }
    setIsCreate(false);
    setProductsWithCategory(productsWithCategoryCopy);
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

  const onCloseImageModal = () => {
    setOpenSecondModal(false);
    setOpen(true);
    setIsEdit(false);
    setIsDelete(false);
    setIsCreate(false);
    setIsImage(false);
  }
  
  const getProductsSelected = async (items) => {
    let selected = [];
    if(order && products){
      const productsCopy = [...products]
      selected = productsCopy?.map((product) => {
        const exist = items.orderItems?.filter((oi) => oi.productId === product.id);
        const isChecked = exist?.length > 0 ? true : false
        const quantity = exist?.length > 0 ? exist?.length : 0
        const isOld = exist?.length > 0 ? true : false
        return {...product, checked: isChecked, quantitySelected: quantity, old: isOld, min: quantity}
      })
    }
    return selected?.filter((s) => s.checked);
  }

  const getProductsInOrderItem = async (orderId) => {
    debugger;
   
    const response = await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order/${orderId}`, {
        method: "GET",
        headers: { Authorization: token }
    })
    const orders = await response.json()
    if(orders){
      debugger;
      //await updateStateTable({ flatId, tableId: id, state: "Busy" })
      orders.orderItems = orders.orderItems.map((items) => {
          return {...items, old: true}
      })
    }
    debugger;
    return orders;
  }

  useEffect( () => {
  }, [selectedProducts])

  useEffect( () => {
  }, [orderItems])

  useEffect( () => {
  }, [eachQuantityCost])

  const settingStates = async (selected, newOrderItems) => {
    debugger;
    setSelectedProducts([...selected]);
    setOrderItems(newOrderItems); 
    setEachQuantityCost(getTotalOrder(selected)); 
    setOpen(true); 
  }

  useEffect(async () => {
    
    if(order && products){
      debugger;
      const result = await getProductsInOrderItem(order.id);
    
      debugger;
      const newOrderItems = await createOrderItems(result.orderItems, true); 
      const selected = await getProductsSelected(result);
      await settingStates(selected, newOrderItems);
      setOrderLoading(false)
    }else{
      setOpen(true);
    }
  }, [order,products])

  useEffect(() => {
    if(isCreate)
    {
      if (!products) return;
      orderByCategories();
    }
  }, [isCreate]);

  const orderByCategories = useCallback(() => {
    const allCategoryProducts = products.map((product) => ({
      ...product,
      name: capitalize(product.name),
      category: 'Todos',
      active: true,
    }));
    const addCategoryToProducts = products.map((product) => ({
      ...product,
      name: capitalize(product.name),
      category: product.productType.name,
      active: true,
    }));
    const allProducts = [...allCategoryProducts, ...addCategoryToProducts];
    if(selectedProducts.length > 0) {
      const selectedProductsCopy = [...selectedProducts]; 
      selectedProductsCopy.forEach((sp) => {
        const productsSelectInAllProducts = allProducts.filter((ap) => ap.id === sp.id);
        productsSelectInAllProducts.forEach((psap) => {
          const index = allProducts.indexOf(psap);
          let temp_ingredient = { ...allProducts[index] };
          temp_ingredient.checked = true;
          temp_ingredient.min = sp.min;
          temp_ingredient.quantitySelected = sp.quantitySelected;
          allProducts[index] = temp_ingredient;
        })
      })
    }  
  setProductsOrderByCategory(groupProductsByCategory(allProducts));
  setProductsWithCategory(allProducts);
  }, [isCreate]);

  const deleteProductFromOrder = () => {
    debugger;
    const orderItemsToKeep = orderItems.filter((item) => ((item.productId !== itemToDelete.id && item.parentId !== itemToDelete.id) || item.old));
    const selectedProductsCopy = [...selectedProducts]
    const index = selectedProductsCopy.indexOf(selectedProductsCopy.find((spc) => spc.id === itemToDelete.id));
    if(index >= 0){
      if(selectedProductsCopy[index].min){
        selectedProductsCopy[index].quantitySelected = selectedProductsCopy[index].min;
        selectedProductsCopy[index].active = false;
      }else {
        selectedProductsCopy.splice(index,1)
      }
    }
    debugger;
    let uniqueItems = [...new Set(orderItemsToKeep.map(item => item.productId))]
      if(uniqueItems.length > 0){
        selectedProductsCopy = uniqueItems.map((ui) => {
          const uniqueItemsInCopy = orderItemsToKeep.filter((c) => c.productId === ui);
          const uniqueWithParents = uniqueItemsInCopy.filter((up) => up.parentId);
          //const uniqueItemsInCopyByParentId = [];
          //if(uniqueItemsInCopy.length <= 0){
          //uniqueItemsInCopyByParentId = copy.filter((c) => c.parentId === ui);
          //}
          const uniqueItemsQuantity = uniqueItemsInCopy.length;
          const newSelectedProduct = productsWithCategory.filter((prod) => prod.id === ui && prod.category === "Todos")
          if(newSelectedProduct.length > 0){
            const newItem = {...newSelectedProduct[0]}

            if(uniqueWithParents.length === uniqueItemsInCopy.length){
              newItem["active"] = false;  
            }

            if(uniqueItemsQuantity > newItem["quantitySelected"]){
              newItem["active"] = true;
            }

            newItem["quantitySelected"] = uniqueItemsQuantity;
            return newItem;
          }
        })
        setSelectedProducts(selectedProductsCopy);
      }else{
        selectedProductsCopy = [];
      }

    // const selectedAdditionalsProductsIndex = selectedProductsCopy.indexOf(selectedProductsCopy.find((spc) => spc.productId === itemToDelete.id)) 
    // if(selectedAdditionalsProductsIndex >= 0){
    //   const additionalSelectedProduct = orderItems.filter((item) => item.productId === selectedProductsCopy[selectedAdditionalsProductsIndex].productId)
    //   if(selectedProductsCopy[selectedAdditionalsProductsIndex].min){
    //     selectedProductsCopy[selectedAdditionalsProductsIndex].quantitySelected = ((selectedProductsCopy[selectedAdditionalsProductsIndex].quantitySelected - additionalSelectedProduct.length) < selectedProductsCopy[selectedAdditionalsProductsIndex].min ? selectedProductsCopy[selectedAdditionalsProductsIndex].min : selectedProductsCopy[selectedAdditionalsProductsIndex].quantitySelected - additionalSelectedProduct.length);
    //   }else{
    //     selectedProductsCopy.splice(selectedAdditionalsProductsIndex,1)
    //   }
    // }
    
    setSelectedProducts(selectedProductsCopy);
    setOrderItems(orderItemsToKeep);
    setOpenSecondModal(false);
    setOpen(true);
  };

  const createOrderItems = async (productSelected, old) => {
    debugger;
    let newOrderItems = []; 
    let copyOrderItems = [...orderItems];
    let orderItem;
    for(var j = 0; j < productSelected?.length; j++){
      const prod = productSelected[j];
      if(old){
        if(newOrderItems.filter((now) => now.productId === prod.productId).length > 0){
          continue;
        }
        const quantity = productSelected.filter((ps) => ps.productId === prod.productId).length;
        for(var i = 0; i < quantity; i++){
          orderItem = 
          {
            id: i,
            productId: prod.productId,
            quantity: 1,
            customization: prod.customization,
            ingredientsRemoved: prod.ingredientsRemoved,
            additionals: prod.additionals,
            name: prod.name,
            salePrice: prod.salePrice,
            priceProduct: prod.salePrice,
            image: prod.image,
            checkedAll: {keepCustomization: false, value: false},
            old: true,
            parentId: prod.parentId
          }
          newOrderItems.push(orderItem);
        }
      }else{
        for(var i = 0; i < prod.quantitySelected; i++)
        {
          const countE = copyOrderItems.filter((old) => old.productId === prod.id && old.id === i);
          if(countE.length <= 0){
            orderItem = 
            {
              id: i,
              productId: prod.id,
              quantity: 1,
              customization: {keepCustomization: false, value: ''},
              ingredientsRemoved: [],
              additionals: [],
              name: prod.name,
              salePrice: prod.salePrice,
              priceProduct: prod.salePrice,
              image: prod.image,
              checkedAll: {keepCustomization: false, value: false},
              old: false,
              parentId: copyOrderItems.find((old) => old.productId === prod.id && old.id === i)?.parentId
            }
          }else
          {
            debugger;
            orderItem = 
            {
              id: countE[0].id,
              productId: prod.id,
              quantity: 1,
              customization: countE[0].customization,
              ingredientsRemoved: countE[0].ingredientsRemoved,
              additionals: countE[0].additionals,
              name: prod.name,
              salePrice: prod.salePrice,
              priceProduct: prod.salePrice,
              image: prod.image,
              checkedAll: countE[0].checkedAll,
              old: countE[0].old,
              parentId: countE[0].parentId,
            }
          }
          const count = copyOrderItems.filter((old) => old.productId === prod.id && old.id === i && old.old);
          if(count?.length > 0){
            orderItem.old = true;
          }

          const orderItemCreated = copyOrderItems.filter((old) => old.productId === prod.id && old.id === i);
          if(orderItemCreated.length > 0){
            newOrderItems.push(orderItemCreated[0]);
          }else {
            newOrderItems.push(orderItem);
          }
        }
      }
    }
    return newOrderItems;
  }

  const handleItemsSelected = (item, currentValue, e) => {
    debugger;
    e.stopPropagation();
    item.quantitySelected = currentValue;
    if (e) {
      if (e.target.id === "plus") {
        const prevValue = Number(e.target.name);
        item.quantitySelected = prevValue + 1;
      }
      if (e.target.id === "minour") {
        const prevValue = Number(e.target.name);
        item.quantitySelected = prevValue - 1;
      }
      if (e.type === "focus") {
        item.quantitySelected = "";
      }
      if (e.type === "blur" && item.quantitySelected < (item.min?item.min:1)) {
        item.quantitySelected = item.min?item.min:1;
      }
    }

    let ingredientsCopy = [...productsWithCategory];
    const ingredientChecked = ingredientsCopy.filter(
      (ingredient) => ingredient.id === item.id
    );
    if (ingredientChecked.length > 0) {
        ingredientChecked.forEach((prod) => {
          const ingredientIndex = ingredientsCopy.indexOf(prod);
          let temp_ingredient = { ...ingredientsCopy[ingredientIndex] };
          temp_ingredient.checked = true;
          temp_ingredient.quantitySelected = item.quantitySelected;
          ingredientsCopy[ingredientIndex] = temp_ingredient;
        })
      setProductsWithCategory(ingredientsCopy);
      setProductsOrderByCategory(groupProductsByCategory(ingredientsCopy));
    } 
    else 
    {
      setProductsWithCategory([...productsWithCategory, item]);
      setProductsOrderByCategory(groupProductsByCategory(productsWithCategory));
    }
  }

  const handleFinalAmount = (total) => {
    setSalesPrice(total);
  };

  const getTotalOrder = (items) => {
    return items?.map((item) => {
      return (
        item.quantitySelected * item.salePrice
      );
    })
  }

  const changeTab = (newValue) => {
    setTabValue(newValue)
  }
  
  const changeTabAutomatic = () => {
    const finalGroup = Object.keys(productsOrderbyCategory).map((key) => productsOrderbyCategory[key]);
    const allProductsTab = finalGroup.length - 1
    setTabValue(allProductsTab)
  }

  const handleSearch = (e) => {
    if (e.target.value === "") {
      setProductsOrderByCategory(groupProductsByCategory(productsWithCategory));
    } 
    else
    {
      const productsOrderbyCategoryCopy = {...productsOrderbyCategory}
      const productsWithCategoryCopy = [...productsWithCategory];
      let filteredItems = productsWithCategoryCopy.filter(
        (item) => { 
          return (
            item.name?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, ""))
            ) && item.category === "Todos"
        }
      );

      if(filteredItems.length <= 0){
        filteredItems = productsWithCategoryCopy.filter(
          (item) =>  item.category === "Todos"
        );
      }
      setProductsOrderByCategory({ ...productsOrderbyCategoryCopy, Todos: filteredItems });
    }
  };

  const updatePendingCustomization = (oldOrderItem) => {
    const oldOrderItemCopy = {...oldOrderItem}
    const pendingCustomizations = [...pendingOrderItemCustomization];
    const index = pendingCustomizations.findIndex((orderItem) => orderItem.id === oldOrderItemCopy.id && orderItem.productId === oldOrderItemCopy.productId)
    if(index < 0)
    {
      pendingCustomizations.push(oldOrderItemCopy);
    }
    setPendingOrderItemCustomization(pendingCustomizations)
  }

  const handleCustomization = (e,item) => {
    debugger;
    const newOrderItems = [...orderItems]
    const pendingCustomizations = [...pendingOrderItemCustomization];
    let orderItemsToUpdate = newOrderItems.filter((orderItem) => orderItem.productId === item.productId)
    if(item.checkedAll.value)
    {
      orderItemsToUpdate.forEach((oitu, indx) => {
        let itemC = {...oitu}
        const newIndex = newOrderItems.indexOf(newOrderItems.find((orderItem) => orderItem.productId === itemC.productId && orderItem.id === itemC.id));
        itemC.customization = {value: e.target.value, keepCustomization: itemC.customization.keepCustomization}
        if(newIndex >= 0)
        {
          newOrderItems[newIndex] = itemC;
        }
        const index = pendingCustomizations.findIndex((orderItem) => orderItem.id === itemC.id && orderItem.productId === itemC.productId)
        if(index < 0)
        {
          pendingCustomizations.push(oitu);
        }
        setPendingOrderItemCustomization(pendingCustomizations);
        setOrderItems(newOrderItems);
      })
    }else 
    {
      const itemToCustom=orderItems.findIndex(orderitem=>orderitem.id === item.id && orderitem.productId===item.productId)
      let itemToUpdate = newOrderItems[itemToCustom];
      itemToUpdate.customization = {value: e.target.value, keepCustomization: itemToUpdate.keepCustomization};
      setOrderItems(newOrderItems);
      updatePendingCustomization(item);
    }    
  }

  const updatePendingIngredients = (ingredient) => {
    const pendingIngredientsCopy = [...pendingIngredients];
    const index = pendingIngredientsCopy.indexOf(pendingIngredientsCopy.find((ing) => ing.id === ingredient.id && ing.index === ingredient.index));
    if(index >= 0)
    {
      let pendingIngredientToUpdate = {...pendingIngredientsCopy[index]}  
      pendingIngredientToUpdate.checked = ingredient.checked ? false : true;
      pendingIngredientsCopy[index] = pendingIngredientToUpdate;
    }
    else 
    {
      pendingIngredientsCopy.push(ingredient);
    }
    setPendingIngredients(pendingIngredientsCopy)
  }

  const handleIngredientsChecked = (ingredient, orderItemId) => {
    debugger;
    let orderItemsCopy = [...orderItems]
    let orderItemsToUpdate = orderItemsCopy.filter((orderItem) => orderItem.productId === ingredient.productId); 
    let orderItemToUpdate = orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.productId === ingredient.productId)
    let pendingIngredientsCopy = [...pendingIngredients];
    if(orderItemToUpdate.checkedAll.value)
    {
        orderItemsToUpdate.forEach((oitu, oiIndex) => {
        const ingredientCopy = {...ingredient}
        ingredientCopy.index = oiIndex;
        ingredientCopy.checked = ingredientCopy.checked ? false : true;
        const newIndex = pendingIngredientsCopy.indexOf(pendingIngredientsCopy.find((ing) => ing.id === ingredientCopy.id && ing.index === ingredientCopy.index));
        if(newIndex >= 0)
        {
          let pendingIngredientToUpdate = {...pendingIngredientsCopy[newIndex]}  
          pendingIngredientToUpdate.checked = ingredient.checked ? false : true;
          pendingIngredientsCopy[newIndex] = pendingIngredientToUpdate;
        }
        else 
        {
          pendingIngredientsCopy.push(ingredientCopy);
        }

        const itemC = {...oitu}
        let itemOrderIngredients = [...itemC["ingredientsRemoved"]]
        const index = itemOrderIngredients.indexOf(itemOrderIngredients.find((ing) => ing.id === ingredient.id));  
        let orderIngredientToUpdateItem = {...itemOrderIngredients[index]}
        orderIngredientToUpdateItem.checked = ingredient.checked ? false : true;
        itemOrderIngredients[index] = orderIngredientToUpdateItem;
        itemC.ingredientsRemoved = itemOrderIngredients;
        const orderItemsIndex = orderItemsCopy.indexOf(orderItemsCopy.find((orderItem) => orderItem.id === oiIndex && orderItem.productId === ingredient.productId))
        orderItemsCopy[orderItemsIndex] = itemC;

        debugger;
        const newOrderItemsToUpdate = orderItemsCopy.filter((orderItem) => orderItem.productId === ingredient.productId)
        if(newOrderItemsToUpdate.length > 0){
          const filtered = newOrderItemsToUpdate.filter((oitu) => !oitu.old);
          for(var i = 0; i < filtered.length; i++){
            const ingredientsRemovedNew = filtered[i].ingredientsRemoved.filter((ir) => ir.checked)
            if(ingredientsRemovedNew.length <= 0){
              setShowNoIngredientsSelected(true);
              //return;
            }else {
              setShowNoIngredientsSelected(false);
            }
          }
        }

        setOrderItems(orderItemsCopy);
        setPendingIngredients(pendingIngredientsCopy)
        //updatePendingIngredients(itemC);
      })
    }
    else 
    {
      let ingredientsRemovedCopy = [...orderItemToUpdate["ingredientsRemoved"]]
      const index = ingredientsRemovedCopy.indexOf(ingredientsRemovedCopy.find((ing) => ing.id === ingredient.id));
      let orderIngredientToUpdate = {...ingredientsRemovedCopy[index]} 
      orderIngredientToUpdate.checked = ingredient.checked ? false : true;
      ingredientsRemovedCopy[index] = orderIngredientToUpdate;
      const orderItemsIndex = orderItemsCopy.indexOf(orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.productId === ingredient.productId))
      orderItemsCopy[orderItemsIndex]["ingredientsRemoved"] = ingredientsRemovedCopy;

      debugger;
        const newOrderItemsToUpdate = orderItemsCopy.filter((orderItem) => orderItem.productId === ingredient.productId)
        if(newOrderItemsToUpdate.length > 0){
          const filtered = newOrderItemsToUpdate.filter((oitu) => !oitu.old);
          for(var i = 0; i < filtered.length; i++){
            const ingredientsRemovedNew = filtered[i].ingredientsRemoved.filter((ir) => ir.checked)
            if(ingredientsRemovedNew.length <= 0){
              setShowNoIngredientsSelected(true);
              //return;
            }else{
              setShowNoIngredientsSelected(false);
            }
          }
        }


      setOrderItems(orderItemsCopy);
      updatePendingIngredients(orderIngredientToUpdate);
    }
  }

  const updatePendingAdditionalProducts = (product) => {
    const pendingAdditionalProductsCopy = [...pendingAdditionalProducts];
    const index = pendingAdditionalProductsCopy.indexOf(pendingAdditionalProductsCopy.find((prod) => prod.id === product.id && prod.index === product.index));
    if(index > 0)
    {
      let pendingAdditionalProductToUpdate = {...pendingAdditionalProductsCopy[index]}  
      pendingAdditionalProductToUpdate.checked = product.checked ? false : true;
      pendingAdditionalProductsCopy[index] = pendingAdditionalProductToUpdate;
    }
    else 
    {
      pendingAdditionalProductsCopy.push(product);
    }
    setPendingAdditionalProducts(pendingAdditionalProductsCopy)
  }

  const createOrderItemForAdditional = (additional, currentOrderItems) => {
    debugger;
    const id = currentOrderItems.filter((oi) => oi.productId === additional.id && oi.parentId === additional.productId)?.length;
    const orderItem = 
    {
      id: id,
      parentId: additional.productId,
      productId: additional.id,
      quantity: 1,
      customization: {keepCustomization: false, value: ''},
      ingredientsRemoved: [],
      additionals: [],
      name: additional.name,
      salePrice: additional.salePrice,
      priceProduct: additional.salePrice,
      image: additional.image,
      checkedAll: {keepCustomization: false, value: ''},
      additional: true,
      old:false
    }
    return orderItem;
  }

  const handleAdditionChecked = (product, orderItemId, productName) => 
  {
    debugger;
    const orderItemsCopy = [...orderItems]
    const orderItemToUpdate = orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.name === productName)
    const orderItemsToUpdate = orderItemsCopy.filter((orderItem) => orderItem.productId === product.productId) 
    let pendingAdditionalProductsCopy = [...pendingAdditionalProducts];

    if(orderItemToUpdate.checkedAll.value)
    {
        orderItemsToUpdate.forEach((oitu, oiIndex) => {
        const productCopy = {...product}
        productCopy.index = oiIndex;
        productCopy.checked = productCopy.checked ? true : false;
        const newIndex = pendingAdditionalProductsCopy.indexOf(pendingAdditionalProductsCopy.find((prod) => prod.id === productCopy.id && prod.index === productCopy.index));
        if(newIndex >= 0)
        {
          let pendingAdditionalProductToUpdate = {...pendingAdditionalProductsCopy[newIndex]}  
          pendingAdditionalProductToUpdate.checked = product.checked ? false : true;
          pendingAdditionalProductsCopy[newIndex] = pendingAdditionalProductToUpdate;
        }
        else 
        {
          pendingAdditionalProductsCopy.push(productCopy);
        }
        const itemC = {...oitu}
        let itemOrderAdditionals = [...itemC["additionals"]]
        const index = itemOrderAdditionals.indexOf(itemOrderAdditionals.find((ing) => ing.id === product.id));  
        let orderAddtionalsToUpdateItem = {...itemOrderAdditionals[index]}
        orderAddtionalsToUpdateItem.checked = product.checked ? false : true;
        itemOrderAdditionals[index] = orderAddtionalsToUpdateItem;
        itemC.additionals = itemOrderAdditionals;
        const orderItemsIndex = orderItemsCopy.indexOf(orderItemsCopy.find((orderItem) => orderItem.id === oiIndex && orderItem.productId === product.productId))
        orderItemsCopy[orderItemsIndex] = itemC;
        setOrderItems(orderItemsCopy);
        setPendingAdditionalProducts(pendingAdditionalProductsCopy)
      })
    }
    else 
    {
      let orderProductsCopy = [...orderItemToUpdate["additionals"]]
      const index = orderProductsCopy.indexOf(orderProductsCopy.find((prod) => prod.id=== product.id));
      let orderProductToUpdate = {...orderProductsCopy[index]} 
      orderProductToUpdate.checked = product.checked ? false : true;
      orderProductsCopy[index] = orderProductToUpdate;
      const orderItemsIndex = orderItemsCopy.indexOf(orderItemsCopy.find((orderItem) => orderItem.id === orderItemId && orderItem.name === productName))
      orderItemsCopy[orderItemsIndex]["additionals"] = orderProductsCopy; 
      setOrderItems(orderItemsCopy);
      updatePendingAdditionalProducts(product);
    }
  }

  const addAllIngredientsIntoProducts = (ingredients, product) => {
    const orderItemsCopy = [...orderItems];
    const orderItemToUpdate = orderItemsCopy.find((orderItem) => orderItem.id === product.id && orderItem.productId === product.productId)
    const ingredientsRemovedCopy = [...orderItemToUpdate["ingredientsRemoved"]]
    ingredients.forEach((ingredient) => {
      const orderIngredient = { id: ingredient.ingredientId, 
        keepCustomization: ingredient.keepCustomization,
        checked: ingredient.checked,
        name: ingredient.name
      }
      ingredientsRemovedCopy.push(orderIngredient);
    })
    const orderItemsIndex = orderItemsCopy.indexOf(orderItemsCopy.find((orderItem) => orderItem.id === orderItemToUpdate.id && orderItem.productId === orderItemToUpdate.productId))
    orderItemsCopy[orderItemsIndex]["ingredientsRemoved"] = ingredientsRemovedCopy;
    setOrderItems(orderItemsCopy)
  }

  const updatePendingCheckingAll = (oldOrderItem) => {
    const oldOrderItemCopy = {...oldOrderItem}
    const pendingApplyAllCopy = [...pendingApplyAll];
    oldOrderItemCopy.checkedAll = {keepCustomization:oldOrderItem.checkedAll.keepCustomization, value: oldOrderItem.checkedAll.value ? false : true};
    const index = pendingApplyAllCopy.findIndex((orderItem) => orderItem.id === oldOrderItem.id)
    if(index < 0)
    {
      pendingApplyAllCopy.push(oldOrderItemCopy);
    }else 
    {
      pendingApplyAllCopy.splice(index, 1)
    }
    setPendingApplyAll(pendingApplyAllCopy)
  }

  const handleCheckedAll = (ingredient, orderItemId) =>
  {
    let orderItemsCopy = [...orderItems];
    let pendingIngredientsCopy = [...pendingIngredients];
    let pendingAdditionalProductsCopy = [...pendingAdditionalProducts];
    let pendingCustomizationsCopy = [...pendingOrderItemCustomization];
    const orderItemsToUpdate = orderItemsCopy.filter((oic) => oic.productId === ingredient.productId && !oic.old);
    let ingredientsToCompare = [...ingredient.ingredientsRemoved]
          ingredientsToCompare = ingredientsToCompare.sort((a,b) => {
            const nameA = a.ingredient.name
            const nameB = b.ingredient.name
            if(nameA < nameB){
              return -1;
            }
            if(nameA > nameB){
              return 1;
            }
            return 0;
    });
    let additionalsTocompare = [...ingredient.additionals];
    let customizationToCompare = {...ingredient.customization};

    orderItemsToUpdate.forEach((oitu) => {
      let itemIngredients = [...oitu.ingredientsRemoved];
      let itemAdditionalProducts = [...oitu.additionals];
      let itemCustomization = {...oitu.customization};
      itemIngredients = itemIngredients.sort((a,b) => {
        const nameA = a.ingredient.name
        const nameB = b.ingredient.name
        if(nameA < nameB){
          return -1;
        }
        if(nameA > nameB){
          return 1;
        }
        return 0;
      });

      ingredientsToCompare.forEach((itc) => {
        const itemIngredient = itemIngredients.filter((ii) => ii.id === itc.id && ii.checked !== itc.checked); 
        if(itemIngredient.length > 0){
          itemIngredient[0].checked = itemIngredient[0].checked ? false : true;
          pendingIngredientsCopy.push(itemIngredient[0])
        }
      })

      additionalsTocompare.forEach((atpc) => {
        const itemProduct = itemAdditionalProducts.filter((ii) => ii.id === atpc.id && ii.checked !== atpc.checked); 
        if(itemProduct.length > 0){
          itemProduct[0].checked = itemProduct[0].checked ? true : false;
          pendingAdditionalProductsCopy.push(itemProduct[0])
        }
      })

      if(itemCustomization.value !== customizationToCompare.value){
        pendingCustomizationsCopy.push(oitu)
      }
    })

    orderItemsCopy = orderItemsCopy.map((item, orderItemId)=> {
      let itemC = {...item}
      if(itemC.productId === ingredient.productId)
      {
        if(!itemC.checkedAll.value){
          itemC.ingredientsRemoved = ingredient.ingredientsRemoved.map((ni) => {
            return {...ni, index: orderItemId}
          });
          itemC.additionals = ingredient.additionals.map((adp) => {
            return {...adp, index: orderItemId}
          });
          itemC.customization = ingredient.customization;
          itemC.checkedAll.value = true;
        }else 
        {
          itemC.checkedAll.value = false;
        }
      } 
      return {...itemC}
    })
   
    setOrderItems(orderItemsCopy);
    setPendingIngredients(pendingIngredientsCopy);
    setPendingAdditionalProducts(pendingAdditionalProductsCopy);
    setPendingOrderItemCustomization(pendingCustomizationsCopy);
    updatePendingCheckingAll(ingredient);
  }

  const handleCreateOrder = async (e) => {
    debugger;
    e.stopPropagation();
    let orderItemsClear;
    setOpen(false)
    if(orderItems?.filter((oi) => oi.old).length > 0){
      const orderId=table.order?.id
      orderItemsClear=orderItems.filter((o) => !o.old).map((orderItem)=>{
        delete orderItem.checkedAll
        delete orderItem.image
        delete orderItem.id
        delete orderItem.active
        delete orderItem.name
        orderItem["customization"] = orderItem.customization.value !== undefined ? orderItem.customization.value : '';
        if(orderItem.additionals.length > 0){
          orderItem.additionals.map((additional)=>{
            if(additional.id){
              additional['productId']=additional.id
              delete additional.id
              return {...additional}
            }               
            return {...additional}
          })
        }
        if(orderItem.ingredientsRemoved.length>0){
          orderItem.ingredientsRemoved = orderItem.ingredientsRemoved.filter((ing) => !ing.checked).map((ingredient)=>{
            if(ingredient.id){
              //ingredient['ingredientId']=ingredient.id
              //delete ingredient.id
              return {...ingredient}
            }
            return {...ingredient}
          })
        }
        return {...orderItem}
      })
      await updateOrder({
        id:orderId,
        total: eachQuantityCost.reduce((a,b) => a + b),
        orderItems: orderItemsClear,
        tableId: table.id,
      })
    }else{
      orderItemsClear=orderItems.filter((o) => !o.old).map((orderItem)=>{
        delete orderItem.checkedAll
        delete orderItem.image
        delete orderItem.id
        delete orderItem.active
        delete orderItem.name
        orderItem["customization"] = orderItem.customization.value !== undefined ? orderItem.customization.value : '';
        if(orderItem.additionals.length > 0){
          orderItem.additionals.map((additional)=>{
            if(additional.id){
              additional['productId']=additional.id
              delete additional.id
              return {...additional}
            }               
            return {...additional}
          })
        }
        if(orderItem.ingredientsRemoved.length>0){
          orderItem.ingredientsRemoved = orderItem.ingredientsRemoved.filter((ing) => !ing.checked).map((ingredient)=>{
            if(ingredient.id){
              //ingredient['ingredientId']=ingredient.id
              //delete ingredient.id
              return {...ingredient}
            }
            return {...ingredient}
          })
        }
        return {...orderItem}
      })
      const response=await createOrder({
        order: {
          tableId: table.id,
          total: eachQuantityCost.reduce((a,b) => a + b),
          orderItems: orderItemsClear,
        }
      })
      if(response===201){
        refetchOrders();
        await updateStateTable({ flatId: table.flatId, tableId: table.id, state: 'Busy' })
      }
    }
    
    resetShowOrder();
    refetchOrders();
    setTotalOrder(salesPrice);

  }

  const resetCustomization = () => {
    debugger;
    let resetItems = [...orderItems];
    resetItems = resetItems.map(item  =>  {
        if(!item.old){
          if(item.ingredientsRemoved.length > 0)
        {
          let ingredients = [...item.ingredientsRemoved]
          ingredients = ingredients.map((i) => {
            const existInPending = pendingIngredients.filter((pi) => pi.id === i.id && pi.index === i.index);
            if(existInPending.length > 0){
              return ({...i, checked: existInPending[0].checked ? false : true })
            }else{
                return ({...i})   
            }
          });
          item.ingredientsRemoved = ingredients;
        }
        if(item.additionals?.length > 0){
          let copyAdditionalProducts = [...item.additionals]
          copyAdditionalProducts = copyAdditionalProducts.map((cap) => {
              const existInPendingProduct = pendingAdditionalProducts.filter((pap) => pap.id === cap.id && pap.index === cap.index)
              if(existInPendingProduct.length > 0){
                return ({...cap, checked: existInPendingProduct[0].checked ? true : false })
              }else {
                return ({...cap})
              }
          })
          item.additionals = copyAdditionalProducts;
        }
        const existPendingCustomization = pendingOrderItemCustomization.filter((poic) => poic.id === item.id);
        if(existPendingCustomization?.length > 0){
            item.customization = existPendingCustomization[0].customization;
        }

        const existInPendingAll = pendingApplyAll.filter((paa) => paa.id === item.id);
        if(existInPendingAll?.length > 0){
          item.checkedAll = existInPendingAll[0].checkedAll;
        }
      }
      return {...item}
    })

    setShowNoIngredientsSelected(false);
    setOrderItems(resetItems)
    setPendingIngredients([]);
    setPendingAdditionalProducts([]);
    setPendingOrderItemCustomization([]);
    setPendingApplyAll([]);
    onCloseDeleteModal();
  }

  const saveCustomization = () => {
    debugger;

    if(showNoIngredientsSelected){
      return;
    }

    let wasRemoved = false;
    let copy = [...orderItems];
    let selectedProductsCopy = [...selectedProducts];
    copy = copy.map((oi) => {
      if(!oi.old){
        if(oi.ingredientsRemoved?.length > 0 )
        {
          let copyIngredients = oi.ingredientsRemoved;
          copyIngredients = copyIngredients.map((coi) => {
            if(!coi.checked)
            {
              return ({...coi, keepCustomization: true})
            }else 
            {
              return ({...coi, keepCustomization: false})
            }
          })
          oi.ingredientsRemoved = copyIngredients;
        }
        if(oi.additionals?.length > 0){
          let copyAdditionalProducts = [...oi.additionals]
          copyAdditionalProducts = copyAdditionalProducts.map((cap) => {
            if(cap.checked){
              return ({...cap, keepCustomization: true})
            }else 
            {
              return ({...cap, keepCustomization: false})
            }
          })
          oi.additionals = copyAdditionalProducts;
        }
        if(oi.customization.value !== ""){
          oi.customization = {keepCustomization: true, value: oi.customization.value}
        }
        if(oi.checkedAll.value){
          oi.checkedAll = {keepCustomization: true, value: oi.checkedAll.value};
        }
      }
      return ({...oi})
    })
    debugger;
    if(pendingAdditionalProducts.length > 0){
      copy.forEach((oi) => {
        if(!oi.old){
          if(oi.additionals?.length > 0){
            let copyAdditionalProducts = [...oi.additionals]
            copyAdditionalProducts.forEach((cap) => {
              if(cap.checked){
              const orderItemsAdditionals = copy.filter((orderItem) => orderItem.productId === cap.id && orderItem.id === cap.index && orderItem.parentId); 
                let additionalOrderItem = createOrderItemForAdditional(cap, copy);
                //if(orderItemsAdditionals.length === 0){
                //additionalOrderItem.id = cap.index;
                const additionalExists = copy.filter((ad) => ad.parentId === additionalOrderItem.parentId && ad.productId === additionalOrderItem.productId && ad.id == (additionalOrderItem.id - 1));
                debugger;
                if(additionalExists.length <= 0){
                  copy.push(additionalOrderItem);
                }
                //}
                //const aditionalExist = selectedProductsCopy.filter((item) => item.id === cap.id);
                // if(aditionalExist.length > 0){
                //   const aditionalExistCopy = {...aditionalExist[0]}
                //     aditionalExistCopy["quantitySelected"] = aditionalExistCopy["quantitySelected"] + 1;
                //   // if(aditionalExistCopy["quantitySelected"] <= cap.index && !wasRemoved){
                //   //   aditionalExistCopy["quantitySelected"] = aditionalExistCopy["quantitySelected"] + 1;
                //   //   aditionalExistCopy["productId"] = cap.productId;
                //   // }else if(aditionalExistCopy["quantitySelected"] < cap.index && wasRemoved){
                //   //   aditionalExistCopy["quantitySelected"] = aditionalExistCopy["quantitySelected"] + 1;
                //   //   aditionalExistCopy["productId"] = cap.productId;
                //   // }
                //   const index = selectedProductsCopy.indexOf(selectedProductsCopy.find((item) => item.id === cap.id));
                //   if(index >= 0){
                //     selectedProductsCopy[index] = aditionalExistCopy;
                //   } 
                // }else {
                //   selectedProductsCopy.push(cap);
                // }
              }else{
                //wasRemoved = true;
                const additionalOrderItemRemove = createOrderItemForAdditional(cap, copy);
                //if(orderItemsAdditionals.length === 0){
                //additionalOrderItem.id = cap.index;
                const additionalRemoveExists = copy.indexOf(copy.find((ad) => ad.parentId === additionalOrderItemRemove.parentId && ad.productId === additionalOrderItemRemove.productId && ad.id == (additionalOrderItemRemove.id - 1)));
                //Remove OrderItem 
                //let orderItemAdditionalExist = copy.indexOf(copy.find((orderItem) => orderItem.parentId === cap.productId && orderItem.additional && cap.index === orderItem.id));
                if(additionalRemoveExists > 0){
                  copy.splice(additionalRemoveExists, 1);
                }
                //Remove SelectedProduct
                // const additionalExist = selectedProductsCopy.indexOf(selectedProductsCopy.find((item) => item.id === cap.id));
                // if(additionalExist >= 0){
                //   if(selectedProductsCopy[additionalExist]["quantitySelected"] === 1){
                //       selectedProductsCopy.splice(selectedProductsCopy.indexOf(additionalExist), 1);
                //   }else{
                //     selectedProductsCopy[additionalExist]["quantitySelected"] = selectedProductsCopy[additionalExist]["quantitySelected"] - 1;
                //   }
                // }
              }
              //setSelectedProducts(selectedProductsCopy);
            })
          }
        }
      })
      let uniqueItems = [...new Set(copy.map(item => item.productId))]
      if(uniqueItems.length > 0){
        selectedProductsCopy = uniqueItems.map((ui) => {
          const uniqueItemsInCopy = copy.filter((c) => c.productId === ui);
          const uniqueWithParents = uniqueItemsInCopy.filter((up) => up.parentId);
          //const uniqueItemsInCopyByParentId = [];
          //if(uniqueItemsInCopy.length <= 0){
          //uniqueItemsInCopyByParentId = copy.filter((c) => c.parentId === ui);
          //}
          const uniqueItemsQuantity = uniqueItemsInCopy.length;
          const newSelectedProduct = productsWithCategory.filter((prod) => prod.id === ui && prod.category === "Todos")
          if(newSelectedProduct.length > 0){
            const newItem = {...newSelectedProduct[0]}
            newItem["quantitySelected"] = uniqueItemsQuantity;
            if(uniqueWithParents.length === uniqueItemsInCopy.length){
              newItem["active"] = false;  
            }else if (uniqueItemsQuantity > newItem["quantitySelected"]){
              newItem["active"] = true;
            }
            return newItem;
          }
        })
        setSelectedProducts(selectedProductsCopy);
      }
      debugger;
    }

    setOrderItems(copy);
    setPendingIngredients([]);
    setPendingAdditionalProducts([]);
    setPendingOrderItemCustomization([]);
    setPendingApplyAll([]);
    setOpenSecondModal(false);
    setOpen(true);
    setIsEdit(false);
    setIsDelete(false);
    setIsCreate(false);
    setShowNoIngredientsSelected(false);
  }
const checkOrder=()=>{
 if(orderItems.length>0){
  const orderItemsHasNewItems=orderItems.some((orderItem)=>orderItem.old===false)
 
  if(orderItemsHasNewItems===false){
    return true
  }else{
    return false
  }
  
 }else{
  return true
 }
 




 
  
}
  let modalComponent;
  if (isEdit) {
    modalComponent = (
      <Modal
      center
        open={openSecondModal}
        onClose={onCloseDeleteModal}
        styles={{ modal: { padding: 0, margin: 0 } }}
        classNames={{
          modal: "inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle w-full md:w-4/5"
        }}
      >
      <TextMobileStepper  items={orderItems.filter((oi) => oi.old !== true)} 
                          name={productName} 
                          handleIngredientsChecked={handleIngredientsChecked}
                          handleAdditionChecked={handleAdditionChecked}
                          handleCustomization={handleCustomization}
                          handleCheckedAll={handleCheckedAll}
                          addAllIngredientsIntoProducts={addAllIngredientsIntoProducts}
                          emptyItemsMessage={noIngredientsSelectedMessage}
                          showEmptyMessage={showNoIngredientsSelected}
                          ></TextMobileStepper>
                          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                 onClick={saveCustomization}
                  type="button"
                  className={showNoIngredientsSelected?'w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-400 text-base font-medium text-white hover:bg-green-500 pointer-events-none opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm':"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"}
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
      center
        open={openSecondModal}
        onClose={onCloseDeleteModal}
        styles={{ modal: { padding: 0, margin: 0 } }}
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
  }else if (isCreate) {
    modalComponent = (
      <Modal
      center
        open={openSecondModal}
        onClose={closeSecondModal}
        styles={{ modal: { padding: 0, margin: 0 } }}
        classNames={{
          modal: "w-screen font-nexa rounded",
        }}
      >
        <>
          <h2 className="ml-4 mr-4 mt-10	 text-xl font-nexa border-b	border-gray-300  ">
            Añadir orden en Mesa {name}
          </h2>
          <div
            className="relative min-w-full text-right h-10"
            style={{ lineHeight: "5rem" }}
          ></div>
          <div className="flex flex-row justify-end	font-normal mb-6  md: mb-2 	">
            <label>
              Buscar
              <input
                type="search"
                className="rounded-sm  border border-gray-200 w-36 ml-2 mr-4 outline-none focus:border-blue-400	"
                onClick={changeTabAutomatic}
                onChange={handleSearch}
                id='Search'
              ></input>
            </label>
          </div>
          <Container
            items={[
              {
                type: "categoryTabs",
                items: productsWithCategory,
                itemsGroup: productsOrderbyCategory,
                handleItemsSelected: handleItemsSelected,
                itemsSelected: orderedProducts,
                handleToggle: handleToggle,
                value: tabValue,
                changeTab: changeTab,
                columns: isSm ? ['Nombre','Precio','Imagen','Acciones']:['Nombre','Precio','Acciones'],
                columnsClassName: isSm ? 'grid justify-items-center justify-center	items-center grid-cols-4':'grid justify-items-center justify-center	items-center grid-cols-3',
                oldOrders:OldOrders
              },
              {
                type: "totalCounter",
                total: eachQuantityCost,
                className: "mr-6",
                handleFinalAmount: handleFinalAmount,
              },
            ]}
          />

          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              onClick={saveProductsAndCloseModal}
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Aceptar
            </button>
            <button
              onClick={onCloseProductsModal}
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Cancelar
            </button>
          </div>
        </>
      </Modal>
    );
  }else if(isImage) {
    modalComponent = (
      <Modal
      center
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
      {loadingAllProducts && orderLoading?<Modal 
        center
        closeOnEsc={false}
        closeOnOverlayClick={false}
        showCloseIcon={false}
          open={open} 
          onClose={onCloseOrderModal}
          styles={{ modal: { padding: 0, margin: 0 } }}
          classNames={{
            modal: "w-screen font-nexa rounded",
          }}
        ><div className="flex items-center justify-center h-72"><CircularProgress></CircularProgress></div> </Modal>:
        <Modal 
        center
          open={open} 
          onClose={onCloseOrderModal}
          styles={{ modal: { padding: 0, margin: 0 } }}
          classNames={{
            modal: "w-screen font-nexa rounded",
          }}
        >
          <Container
            items={[
              {
                type: "masterView",
                title: `Orden Mesa ${name}`,
                items: selectedProducts,  
                headers: headers,
                pageSize: pageSize,
                className: "pb-0",
                rowsPerPageOptions: rowsPerPageOptions,
                checkboxSelection: checkboxSelection,
                disableSelectionOnClick: disableSelectionOnClick,
                exportItems: false,
              
                handleAdd: order && products && orderLoading?false:handleAdd,
                showMobileSlider:false,
                showSearcher:false,
                showDataGrid: true,
                isLoading:order && products?orderLoading:false
              },
              {
                type: "totalCounter",
                total: eachQuantityCost,
                className: "mr-12",
                handleFinalAmount: handleFinalAmount,
              },
            ]}
          />
         
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              onClick={handleCreateOrder}
              type="button"
              className={checkOrder()?"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-400 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm pointer-events-none	":"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"}
              //className={order && products && orderLoading? "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-400 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm pointer-events-none	":"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"}
            > Guardar </button>
            <button
              onClick={onCloseOrderModal}
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            > Cancelar </button>
          </div>
        </Modal>}
      </>
    </div>
  );
}

export default NewOrder;