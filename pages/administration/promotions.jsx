import React, { useState, useEffect, useReducer } from "react";
import { useFormik } from 'formik';
import MasterView from "../../components/MasterView/MasterView";
import Footer from "../../components/Footer/Footer";
import EditIcon from "@material-ui/icons/Edit";
import DeleteOutlineOutlinedIcon from "@material-ui/icons/DeleteOutlineOutlined";
import currencyFormatter from "../../utils/formats/currencies/col";
import Modal from "../../components/Modals/Modal";
import Container from "../../components/Containers/Container";
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import WarningIcon from "@material-ui/icons/Warning";
import LayoutMain from '../../components/layouts/LayoutMain'
import IngredientsComponent from "../../components/IngredientsComponent/IngredientsComponent";
import { selectOption, requiredField, valueGraterThan0, valueGraterOrEqualTo0, selectAcorrectOption, companyName, productTitle, BASE_URL_PRODUCTS_SERVICE, promotionsTitle } from "../../config/variables";
import Head from 'next/head'
import { getValidDateFormatWithHours, handleCurrencyChange,parseCookie ,getValidDateFormatWithSlash} from '../../utils/commonFunctions'
import { useCookie } from "../../hooks/useStorage";
import { getValidDateFormat } from "../../utils/commonFunctions";
import { alertService } from "../../service/AlertService";
import useUser from "../../hooks/useUser";
import useMediaQuery from "../../hooks/useMediaQuery";
import defaultImage from '../../public/images/defaultImage.jpg'

const initialState = {
    id: "",
    salesPrice: "",
    name: "",
    description: "",
    minimumProfitMargin: 0,
    category: "",
    code:"",
    days:[],
    initialDate:new Date(),
    endDate:new Date(new Date().setHours(23, 59, 59, 999)),
    image:'',
    activeState:true,
    readOnly:"flex items-center justify-center mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12	",
    isAdd: false,
    isEdit: false,
    isDelete: false,
    createIngredient: false,
};

const reducer = (state, action) => {
    switch (action.type) {
        case "add":
            return action.payload;
        case "delete":
            return action.payload;
        case "edit":
            return action.payload;
        case "set":
            return action.payload;
        case "close":
            return initialState;
        case "createIngredients":
            return action.payload;
        case "checked":
            return action.payload;
        default:
            return state;
    }
};

const Promotions = () => {
    //Reducer
    const [state, dispatch] = useReducer(reducer, initialState);
    const days=[{ id: 0, name: "Lunes" },{ id: 1, name: "Martes" },{ id: 2, name: "Miércoles" },{ id: 3, name: "Jueves" },{ id: 4, name: "Viernes" },{ id: 5, name: "Sábado" },{ id: 6, name: "Domingo" }]
    const getProductsCategory = (params) => {
        return `${params.value?.name || ""} `;
    };

    //UseStates
    const [products, setProducts] = useState([]);
    const [ingredients, setIngredients] = useState([]);
    
    const {isAdmin}=useUser()
    const [ingredientsSelected, setIngredientsSelected] = useState([]);
    const [ingredientsChecked, setIngredientsChecked] = useState([]);
    const [categories, setCategories] = useState([{ id: 0, name: selectOption }]);
    const [showModal, setShowModal] = useState(false);
    const [showIngredientsModal, setShowIngredientsModal] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalDescription, setModalDescription] = useState("");
    const [salesPrice, setSalesPrice] = useState(0)
    const [token] = useCookie({key: 'goin-token'})
    const isSm = useMediaQuery(' (min-width: 640px)');
    const isMd = useMediaQuery(' (max-width: 768px)');
    const [isLoading,setIsLoading]=useState(true)
    const [headers, setHeaders] = useState([{
        field: "name",
        headerName: "Nombre",
        editable: false,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        renderHeader: (params) => <strong>{"Nombres"}</strong>,
        headerAlign: "center",
        flex: 0.8,
    },
    {
        field: "salePrice",
        headerName: "Precio",
        editable: false,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        renderHeader: (params) => <strong>{"Precio"}</strong>,
        valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
        headerAlign: "center",
        flex: 0.8,
        type: "number",
    },
    {
        field: "description",
        headerName: "Descripción",
        editable: false,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        renderHeader: (params) => <strong>{"Descripción"}</strong>,
        headerAlign: "center",
        flex: 1,
    },
   
    
    {
        field: "from",
        headerName: "Desde",
        editable: false,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        renderHeader: (params) => <strong>{"Desde"}</strong>,
        valueFormatter: (params) => getValidDateFormatWithHours(params.row?.initialDate),
        align:'center',
      headerAlign: 'center',
        flex: 0.7,
    },
    {
        field: "to",
        headerName: "Hasta",
        editable: false,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        renderHeader: (params) => <strong>{"Hasta"}</strong>,
        valueFormatter: (params) => getValidDateFormatWithHours(params.row?.endDate),
        align:'center',
      headerAlign: 'center',
        flex: 0.7,
    },
    {
        field: "state",
        headerName: "Estado",
        editable: false,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        renderHeader: (params) => <strong>{"Estado"}</strong>,
        valueFormatter: (params) =>params.row?.activeState?'Activa':'Inactiva',
        align:'center',
      headerAlign: 'center',
        flex: 0.7,
    },
    {
        field: "code",
        headerName: "Código",
        editable: false,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        renderHeader: (params) => <strong>{"Código"}</strong>,
        //valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
        headerAlign: "center",
        align:'center',
        flex: 0.80,
        type: "number",
      },
    {
        field: "actions",
        headerName: "",
        editable: false,
        disableClickEventBubbling: true,
        sortable: false,
        headerClassName: 'hideColumn',
        align:'center',
        headerAlign: 'center',
        
        renderHeader: (params) => <strong>{'Acciones'}</strong>,
        flex: 0.5,
        disableColumnMenu: true,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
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
    ]);
    const formik = useFormik({
        initialValues: {
            name: state.name,
            description: state.description,
            salesPrice: state.salesPrice,
            minimumProfitMargin: state.minimumProfitMargin,
            category: state.category,
            code:state.code,
            days:state.days,
            activeState:state.activeState,
            initialDate:state.initialDate,
            endDate:state.endDate,
            image:state.image,
            readOnly:state.readOnly
        },
        enableReinitialize: true,
        validate: (values) => {
            const errors = {}
            if (!values.name) {
                errors.name = requiredField;
            }

            if (!values.description) {
                errors.description = requiredField;
            }
            if (!values.code) {
                errors.code = requiredField;
            }
            if (!values.salesPrice) {
                errors.salesPrice = requiredField;

            } else if (values.salesPrice <= 0) {
                errors.salesPrice = valueGraterThan0;
            }

            if (!values.minimumProfitMargin && values.minimumProfitMargin !== 0) {
                errors.minimumProfitMargin = requiredField
            } else if (values.minimumProfitMargin < 0) {
                errors.minimumProfitMargin = valueGraterOrEqualTo0;
            }
            if (values.category === 0) {
                errors.category = selectAcorrectOption;
            }
            if (values.days.length<0) {
                errors.category = selectAcorrectOption;
            }
           
            return errors;
        },
        onSubmit: (values) => {
            submitProduct();
        },
    })

    let marginDiff = 0;
    const capitalize = (string) => {
        return string?.charAt(0).toUpperCase() + string?.slice(1).toLowerCase();
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!showModal && !showIngredientsModal) {
                Promise.all([
                    fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/GetProductPromotion`, {headers: { Authorization: token }}),
                    fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/ProductType`, {headers: { Authorization: token }}),
                    fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/GetAllProductAsync`, {headers: { Authorization: token }}),
                ])
                    .then((results) => {
                        return Promise.all(results.map((result) => result.json()));
                    })
                    .then((data) => {
                   
                        const dataToUpperCase = data[0].map((item) => {
                            const days=item.days.map((day)=>{
                                if(day==='Lunes'){
                                    return 0
                                }
                                if(day==='Martes'){
                                    return 1
                                }
                                if(day==='Miercoles'){
                                    return 2
                                }
                                if(day==='Jueves'){
                                    return 3
                                }
                                if(day==='Viernes'){
                                    return 4
                                }
                                if(day==='Sabado'){
                                    return 5
                                }
                                if(day==='Domingo'){
                                    return 6
                                }
                                return Number(day)
                            })
                          
                            return (
                            
                            {
                                id: item.id,
                                name: capitalize(item.name),
                                description: capitalize(item.description),
                                salePrice: item.salePrice,
                                quantity: item.quantity,
                                initialDate:item.initialDate,
                                endDate:item.endDate,
                               
                                productType: {
                                    id: item.productType.id,
                                 
                                    name: capitalize(item.productType.name),
                                   
                                },
                                image:item.image,
                                minimumProfitMargin: item.minimumProfitMargin,
                                discount: item.discount,
                                productIngredients: item.productIngredients,
                                days:days,
                                activeState:item.activeState,
                                code:item.code,
                            }
                        )})
                        
                        setProducts(dataToUpperCase);
                    
                        let filterCategories=[]
                        const filterRepetead=data[1].map((item)=>{
                         
                           if(filterCategories.some((elem)=>elem.name==="Promocion")){
                               if(item.name!=='Promocion'){
                                filterCategories.push(item)
                               }
                           }else{
                           
                            filterCategories.push(item)
                           }
                           
                       
                           
                            
                        })
                    
                        setCategories(data[1].concat({ id: 0, name: selectOption }));

                        const addCategoryToProducts = data[2]?.map((product) => ({
                            ...product,
                            name: capitalize(product.name),
                            category: product.productType.name,
                            
                          }));
                          const result = data[2]?.map((info) => {
                            return { ...info, checked: false, quantitySelected: 0,category: info.productType?.name, };
                        });
                        setIngredients(result);
                        setIsLoading(false)
                    });
            }
        }, 1000)
        return () => clearTimeout(timer);
    }, [showModal]);

    useEffect(() => {
        if (showModal) {
            Promise.all([fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/GetAllProductAsync`,{headers: { Authorization: token }})])
                .then((results) => {
                    return Promise.all(
                        results.map((result) => {
                            return result.json();
                        })
                    );
                })
                .then((data) => {
                  
                    const result = data[0].map((info) => {
                        return { ...info, checked: false, quantitySelected: 0,category: info.productType?.name, };
                    });

                    setIngredients(result);
                    return;
                });
        }
    }, [state.isAdd]);

    useEffect(() => {
        if (state.isEdit) {
            Promise.all([fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/${state.id}`, {headers: { Authorization: token }})])
                .then((results) => {
                    return Promise.all(
                        results.map((result) => {
                            return result.json();
                        })
                    );
                })
                .then((data) => {
                  
                    /* RV: Creating new array to update (mutate) properties */
                    let ingredientsCopy = [...ingredients]
                    
                    const filteredIngredientsCopy=ingredientsCopy.filter((ingredientCopy)=>ingredientCopy.productType?.name!=='Promocion')
                    
                    

                    let productIngredients = [];
                    data[0].parents?.map((pi) => {
                        const ingredientChecked = ingredientsCopy.filter((ingredient) => ingredient.id === pi.parentId)
                       
                        if (ingredientChecked.length > 0) {
                            const ingredientIndex = ingredientsCopy.indexOf(ingredientChecked[0])
                            
                            let temp_ingredient = { ...ingredientsCopy[ingredientIndex] }
                            temp_ingredient.checked = true
                            temp_ingredient.quantitySelected = pi.quantity
                            ingredientsCopy[ingredientIndex] = temp_ingredient;
                            setIngredients(ingredientsCopy)
                            productIngredients.push(temp_ingredient);
                        }
                    });
                    setIngredientsSelected([...ingredientsSelected, ...productIngredients])
                });
        }
    }, [state.isEdit]);

    useEffect(() => {
        if (showModal && !showIngredientsModal) {
            Promise.all([
                fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Ingredient/GetIngredientAll`, {headers: { Authorization: token }}),
            ])
                .then((results) => {
                    return Promise.all(results.map((result) => result.json()));
                })
                .then((data) => {
                    const newAllIngredients = data[0].map((pi) => {
                        const ingredientChecked = ingredientsSelected.filter((ingredient) => ingredient.id === pi.id);
                        if (ingredientChecked.length > 0) {
                            pi.checked = true;
                            pi.quantitySelected = ingredientChecked[0].quantitySelected;
                        }
                        else { pi.checked = false; }
                        return pi;
                    })
                    setIngredients(newAllIngredients);
                })
        }
    }, [showIngredientsModal]);

    const handleDelete = (params) => {
        const productName = params.row===undefined?params.name:params.row.name;
        const rowValues = params.row===undefined?params:params.row;
        setModalTitle("Eliminar Promoción");
        setModalDescription(productName);
        const payload = {
            isEdit: false,
            isDelete: true,
            isAdd: false,
            days:[],
            id: rowValues["id"],
        };

        dispatch({ type: "delete", payload: payload });
        setIngredientsSelected([]);
        setShowModal(true);
    };

    const handleAdd = () => {
        
        const categoryFinder=categories.find((item)=>item.name==='Promocion')
  
        dispatch({
            type: "add",
            payload: {
                isAdd: true,
                isEdit: false,
                isDelete: false,
                id: state.id,
                days:state.days,
                initialDate:state.initialDate,
                endDate:state.endDate,
                activeState:state.activeState,
                readOnly:"pointer-events-none flex items-center justify-center mt-5 mb-5 w-4/5 h-12 inline-block md:w-6/12",
                category: categoryFinder?categoryFinder:{ id: 0, name: selectOption },
                createIngredient: false
            },
        });
        setModalTitle("Agregar Promociones");
        setIngredientsSelected([]);
        setShowModal(true);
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

    const onClose = () => {
        setShowModal(false);
        formik.resetForm();
        setIngredientsSelected([]);
        setIngredientsChecked([]);
        dispatch({ type: "close" });
    };

    const onCloseIngredientsModal = () => {
        const payload = {
            id: state.id,
            salesPrice: formik.values.salesPrice,
            name: formik.values.name,
            description: formik.values.description,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            category: formik.values.category,
            image:formik.values.image,
            code:formik.values.code,
            isAdd: state.isAdd,
            isEdit: state.isEdit,
            isDelete: state.isDelete,
            createIngredient: false
        }

        dispatch({ type: "createIngredients", payload: payload });
        setShowModal(true);
        setShowIngredientsModal(false);
    }

    const submitProduct = async (event) => {
        if (state.id === undefined || state.id == "undefined") {
            return;
        }
        if (state.isEdit) {
            {/*const ingredientes = [];
            ingredientsSelected.map((is, index) => {
                ingredientes.push({
                    IngredientId: is.id,
                    Quantity: is.quantitySelected,
                });
            });
        */}
            const ingredients = ingredientsSelected.map((item, index) => {
                const productIngredients= item.productIngredients.map((prodIngredient)=>{
                    return {
                        IngredientId:prodIngredient.ingredient.id,
                        name:prodIngredient.ingredient.name,
                        Code:prodIngredient.ingredient.code,
                        Quantity: prodIngredient.quantity * item.quantitySelected,
                    }
                })
                return productIngredients
                
             });
         
             let merged = [].concat.apply([], ingredients);
           
             const productsIds = ingredientsSelected.map((item, index) =>{ 
                 return {
                     //id:item.id,
                     //productId:item.id,
                     parentId:item.id,
                     quantity:item.quantitySelected
                 }
                 });
                 const formatInitialDate=typeof formik.values.initialDate==='string'?formik.values.initialDate: formik.values.initialDate.toJSON()
                 const formatEndDate=typeof formik.values.endDate==='string'?formik.values.endDate: formik.values.endDate.toJSON()
            const productTypeName=categories.find((category)=>category.id===formik.values.category)
           const days=formik.values.days.map((day)=>day.toString())
         
try{
    const res = await fetch(
        `${BASE_URL_PRODUCTS_SERVICE}/api/Product/${state.id}`,
        {
            body: JSON.stringify({
                id:state.id,
                name: formik.values.name,
                code:formik.values.code,
                description: formik.values.description,
                salePrice: formik.values.salesPrice,
                minimumProfitMargin: formik.values.minimumProfitMargin,
                activeState:formik.values.activeState,
                initialDate:formatInitialDate,
                endDate:formatEndDate,
                ProductType: { id: formik.values.category ,
                    name:productTypeName?.name
                },
                productTypeId:formik.values.category,
                days:days,
            parents:productsIds,
            ProductIngredients: merged,
                image:formik.values.image
            }),
            headers: {
                accept: "*/*",
                "Content-Type": "application/json-patch+json",
                Authorization: token
            },
            method: "PUT",
        }
    ) 
   
    



    if (res.status===201 || res.status===200 || res.status===204 ) {
        setShowModal(false);
        dispatch({ type: "close" });
        alertService.success('Promoción editada correctamente.');
    }else{
         res.text().then(text => {
          
            alertService.error(text)
            dispatch({ type: "close" });
    setShowModal(false);})
    }
}catch(error){
   console.log(error)
}
          
               

           
        } else if (state.id === "" && !state.isDelete) {
         
            const ingredients = ingredientsSelected.map((item, index) => {
               const productIngredients= item.productIngredients.map((prodIngredient)=>{
                   return {
                       IngredientId:prodIngredient.ingredient.id,
                       name:prodIngredient.ingredient.name,
                       Code:prodIngredient.ingredient.code,
                       Quantity: prodIngredient.quantity * item.quantitySelected,
                   }
               })
               return productIngredients
               
            });
        
            let merged = [].concat.apply([], ingredients);
          
            const productsIds = ingredientsSelected.map((item, index) =>{ 
                return {
                    id:item.id,
                    productId:item.id,
                    parentId:item.id,
                    quantity:item.quantitySelected
                }
                });
            const formatInitialDate=formik.values.initialDate.toJSON()
           const formatEndDate=formik.values.endDate.toJSON()
           const productTypeName=categories.find((category)=>category.id===formik.values.category)


try{
    const res = await fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product`, {
        body: JSON.stringify({
            name: formik.values.name,
            description: formik.values.description,
            salePrice: formik.values.salesPrice,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            activeState:formik.values.activeState,
            days:formik.values.days,
            initialDate:formatInitialDate,
            endDate:formatEndDate,
            code:formik.values.code,
            ProductType: { id: formik.values.category.id ,name:productTypeName?.name},
            productTypeId:formik.values.category.id,
            parents:productsIds,
            ProductIngredients: merged,
            image:formik.values.image
        }),
        headers: {
            accept: "*/*",
            "Content-Type": "application/json-patch+json",
            Authorization: token
        },
        method: "POST",
    });
    if (res.status===201 || res.status===200 || res.status===204 ) {
        setShowModal(false);
        dispatch({ type: "close" });
        alertService.success('Promoción creada correctamente.');
    }else{
         res.text().then(text => {
          
            alertService.error(text)
            setShowModal(false);
            dispatch({ type: "close" })})
    }
}catch(error){
  console.log(error)
}
       
        } else {
            const res = await fetch(
                `${BASE_URL_PRODUCTS_SERVICE}/api/Product/${state.id}`,
                {
                    headers: {
                        accept: "*/*",
                        "Content-Type": "application/json-patch+json",
                        Authorization: token
                    },
                    method: "DELETE",
                }
            )
            if (res.status===201 || res.status===200 || res.status===204 ) {
                setShowModal(false);
                dispatch({ type: "close" });
                alertService.success('Promoción eliminada correctamente.');
            }else{
                 res.text().then(text => {
                  
                    alertService.error(text)
                    dispatch({ type: "close" });
            setShowModal(false);})
            }
           
           
        }
    };

    const deleteCheked = (item) => {
        const filteredItem = ingredientsSelected.filter(
            (checkedItem) => item.id !== checkedItem.id
        );

        setIngredientsSelected(filteredItem);
        return;
    };

    const handleIngredientsSelected = (item, currentValue, e) => {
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
            if ((e.target.tagName === 'path' && e.type === 'click') || e.target.id === 'delete') {
                deleteCheked(item);
            }
            if (e.type === "focus") {
                item.quantitySelected = "";
            }
            if (e.type === "blur" && item.quantitySelected === 0) {
                item.quantitySelected = 1;
            }
        }

        let ingredientsCopy = [...ingredientsSelected]
        const ingredientChecked = ingredientsCopy.filter((ingredient) => ingredient.id === item.id)
        if (ingredientChecked.length > 0) {
            const ingredientIndex = ingredientsCopy.indexOf(ingredientChecked[0])
            let temp_ingredient = { ...ingredientsCopy[ingredientIndex] }
            temp_ingredient.checked = true
            temp_ingredient.quantitySelected = item.quantitySelected
            ingredientsCopy[ingredientIndex] = temp_ingredient;
            setIngredientsChecked(ingredientsCopy)
        } else {
            setIngredientsSelected([...ingredientsSelected, item]);
        }
    };

    const handleFinalAmount = (total) => {
        setSalesPrice(total)
    }

    const createIngredients = () => {
        const payload = {
            id: state.id,
            salesPrice: formik.values.salesPrice,
            name: formik.values.name,
            description: formik.values.description,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            category: formik.values.category,
            isAdd: state.isAdd,
            isEdit: state.isEdit,
            isDelete: state.isDelete,
            createIngredient: true
        }
        dispatch({ type: "createIngredients", payload: payload });
        setShowModal(false);
        setShowIngredientsModal(true);
    }

    const eachQuantityCost = ingredientsSelected.map(ingredients => {
        return ingredients.quantitySelected * ingredients.salePrice
    })

    if (eachQuantityCost.length > 0) {
        const costs = eachQuantityCost?.reduce((a, b) => a + b);
        const percentage = (costs * formik.values.minimumProfitMargin) / 100;
        marginDiff = ((costs + percentage) > formik.values.salesPrice) ? true : false;
    }

    const FullWidthTabs = (ingredients) => {
    
        const filteredItems=ingredients.filter((ingredient)=>ingredient.category!=='Promocion')
        let group = filteredItems.reduce((r, a) => {
            r[a?.category] = [...(r[a?.category] || []), a];
            return r;
          }, {});
        return [
            {
                type: "categoryTabs",
                items: filteredItems,
                itemsGroup:group,
                itemsSelected: ingredientsSelected,
                order: 2,
                handleToggle: handleToggle,
                handleItemsSelected: handleIngredientsSelected,
                columns:isSm?['Nombre','Precio','Imagen','Acciones']:['Nombre','Precio','Acciones'],
                columnsClassName:isSm?'grid grid-cols-4 justify-items-center justify-center	items-center':'grid grid-cols-3 justify-items-center justify-center	items-center'
           
            },
            {
                type: '',
                containerItems: [
                    {
                        type: "paragraph",
                        value: "Selecciona los productos",
                        order: 1,
                        className: "pl-10 mb-5 text-xs md:text-base",
                    },
                    
                ],
                order: 1,
                className: 'flex flex-row justify-between	items-center',
            },
            {
                type: 'totalCounter',
                total: eachQuantityCost,
                marginDiff: marginDiff,
                handleFinalAmount: handleFinalAmount
            }
        ];
    };

    const checkFieldValidation = (value, touched) => {
        if (touched && value) {
            return true;
        } else {
            return false;
        }
    };
    const handleDateChange = (field, value) => {
     
        formik.setFieldValue(field, new Date(value));
      }



    const createFormObject = (categories) => {
        let formItems = [
            {
                name: "createCategoryForm",
                type: "horizontalForm",
                formClassName:isSm?'flex flex-col items-center lg:flex-row flex-wrap w-3/4 ':'flex flex-col items-center w-full',
                 //className: "flex flex-col items-center w-full md:flex-row flex-wrap",
                className:isSm?'flex flex-row items-center lg:flex flex-row items-center	':'flex flex-col items-center',
                extaItemsFormClassName:isSm?'flex flex-col items-center w-1/5 md:w-1/3	':'flex flex-col items-center w-4/5	',
                formItems: [
                    {
                        name: "name",
                        type: "text",
                        order: 1,
                        labelText: "Nombre",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                       
                        minLength: 2,
                        maxLength: 30,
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
                        name: "description",
                        type: "text",
                        order: 3,
                        labelText: "Descripción",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                        minLength: 2,
                        maxLength: 30,
                        minRows: 2,
                        maxRows: 3,
                        readOnly: false,
                        value: { value: formik.values.description },
                        helperText: { value: formik.errors.description },
                        error: {
                            value: checkFieldValidation(
                                formik.errors.description,
                                formik.touched.description
                            ),
                        },
                        onChange: { value: formik.handleChange },
                        onBlur: { value: formik.handleBlur },
                    },
                    {
                        name: "salesPrice",
                        type: "currency",
                        order: 2,
                        labelText: "Precio de Venta",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "w-full MuiInputBase-input MuiInput-input MuiInputBase-inputAdornedStart",
                        controlClasses: 'w-full md:w-8/12',
                        placeholder: "Precio de Venta",
                        min: 0,
                        maxLength: 10,
                        helperText: { value: formik.errors.salesPrice },
                        value: { value: formik.values.salesPrice },
                        error: {
                            value: checkFieldValidation(
                                formik.errors.salesPrice,
                                formik.touched.salesPrice
                            ),
                        },
                        onChange: { value: (value) => handleCurrencyChange(formik, 'salesPrice', value) },
                        onBlur: { value: formik.handleBlur },
                    },
                    {
                        name: "minimumProfitMargin",
                        type: "currency",
                        order: 3,
                        labelText: "Margen minimo (%)",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "w-full text-center pt-2 pb-2",
                        controlClasses: 'w-full md:w-8/12',
                        placeholder: "Margen minimo",
                        prefix:' ',
                        minLength: 2,
                        maxLength: 10,
                        readOnly: false,
                        min: 0,
                        max: 10,
                        helperText: { value: formik.errors.minimumProfitMargin },
                        value: { value: formik.values.minimumProfitMargin },
                        error: {
                            value: checkFieldValidation(
                                formik.errors.minimumProfitMargin,
                                formik.touched.minimumProfitMargin
                            ),
                        },
                        onChange: { value: (value) => handleCurrencyChange(formik, 'minimumProfitMargin', value) },
                        onBlur: { value: formik.handleBlur },
                    },
                    {
                        name: "category",
                        type: "select",
                        labelText: "Selecciona Categoría",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        labelClassName: "block w-56 mb-2",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                        options: categories,
                        value: formik.values.category,
                        readOnly:true,
                        helperText: {value: formik.errors.category},
                        error:{value: checkFieldValidation(formik.errors.category, formik.touched.category)},
                        onChange: { value: formik.handleChange },
                        onBlur: { value: formik.handleBlur },
                        handleId: true
                    },  {
                        name: "code",
                        type: "text",
                        order: 1,
                        labelText: "Código",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                       
                        minLength: 2,
                        maxLength: 30,
                        readOnly: false,
                        helperText: { value: formik.errors.code },
                        error: {
                            value: checkFieldValidation(
                                formik.errors.code,
                                formik.touched.code
                            ),
                        },
                        value: { value: formik.values.code },
                        onChange: { value: formik.handleChange },
                        onBlur: { value: formik.handleBlur },
                    },{
                        name: "days",
                        type: "selectMultiple",
                        labelText: "Selecciona los dias",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        labelClassName: "block w-56 mb-2",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                        options: days,
                        value: formik.values?.days?.sort((a, b) => a - b),
                        helperText: {value: formik.errors.days},
                        error:{value: checkFieldValidation(formik.errors.days, formik.touched.days)},
                        onChange: formik.handleChange ,
                        onBlur: { value: formik.handleBlur },
                        handleId: true,
                        previewMessage:'Selecciona los dias',
                        defaultPreviewMessage:'Hubo un error al cargar los dias',
                    },   {
                        name: "initialDate",
                        type: "dateTime",
                        labelText: "Desde",
                        controlClasses: "w-full md:w-8/12",
                        labelClassName: "inline w-full ",
                        inputContainerClassName: "flex items-center mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
                        minLength: 2,
                        maxLength: 10,
                        required: true,
                        readOnly: false,
                        format: "dd/MM/yyyy HH:mm:ss",
                        disableFuture:false,
                        disablePast:true,
                        minDateMessage:'La fecha elegida no puede ser menor a este momento.',
                        minDate:new Date(),
                        maxDate:new Date(new Date().setFullYear(new Date().getFullYear() + 5)),
                        helperText: { value: formik.errors.initialDate },
                        error: {value:formik.errors.initialDate},
                        value: { value: formik.values.initialDate },
                        onChange: { value: (value) => handleDateChange('initialDate', value) },
                        onBlur: { value: (value) => handleDateChange('initialDate', value) },
                       
                      },
                      {
                        name: "endDate",
                        type: "dateTime",
                       
                        labelText: "Hasta",
                        controlClasses: "w-full md:w-8/12",
                        labelClassName: "inline w-full ",
                        inputContainerClassName: "flex items-center mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
                        minLength: 2,
                        maxLength: 10,
                        required: true,
                        readOnly: false,
                        format: "dd/MM/yyyy HH:mm:ss",
                        disableFuture:false,
                        disablePast:true,
                        minDateMessage:'La fecha elegida no puede ser menor a este momento.',
                        minDate: formik.values.initialDate,
                        maxDate:new Date(new Date().setFullYear(new Date().getFullYear() + 5)),
                        helperText: { value: formik.errors.endDate },
                        error: { value: formik.errors.endDate},
                        value: { value: formik.values.endDate },
                        onChange: { value: (value) => handleDateChange('endDate', value) },
                        onBlur: { value: (value) => handleDateChange('endDate', value) },
                      },   
                    
                      
                      {
                        name: "activeState",
                        type: "checkBox",
                        labelText: "Promoción activa:",
                        controlClasses: "w-full ",
                        labelClassName: "inline w-full",
                        inputContainerClassName: "flex items-center justify-center mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
                        required: true,
                        readOnly: false,
                        value: formik.values.activeState,
                        helperText: {value: formik.errors.activeState},
                        error:{value: checkFieldValidation(formik.errors.activeState, formik.touched.activeState)},
                        onChange: { value: formik.handleChange },
                        onBlur: { value: formik.handleBlur },
                      }, 
                       
                ],
                extraItems:[
                    {
                        name:'image',
                        type:'image',
                        src:formik.values.image?formik.values.image:defaultImage.src,
                        className:'rounded-md w-52	h-52 object-cover'
                    },
                  {
                    name:'Imagen',
                    type:'imageUploadInput',
                    id:"image",
                      className:'mt-5 mb-5  flex flex-col justify-center items-center w-full',
                      formikSetter:formik
                    }  
                ],
               
                order: 2,
            },
          
        ];

        return formItems;
    };

    const handleEdit = (params) => {
      
        const rowValues = params.row===undefined?params:params.row;
    
        const payload = {
            id: rowValues["id"],
            name: rowValues["name"],
            description: rowValues["description"],
            salesPrice: rowValues["salePrice"],
            minimumProfitMargin: rowValues["minimumProfitMargin"],
            category: rowValues["productType"].id,
            initialDate:rowValues["initialDate"],
            days:rowValues["days"]?rowValues["days"]:[],
    endDate:rowValues["endDate"],
    activeState:rowValues["activeState"],
    image:rowValues["image"],
    readOnly:state.readOnly,
    code:rowValues["code"],
            isEdit: true,
            isAdd: false,
            isDelete: false,
            createIngredient: false
        };
       
        dispatch({ type: "edit", payload: payload });
        setModalTitle("Editar Promoción");
        setShowModal(true);
        setIngredientsSelected([]);
    };

    //Properties
    const title = "Promociones";
    const disableSelectionOnClick = true;
    const pageSize = 5;
    const rowsPerPageOptions = [2];
    const checkboxSelection = false;
    const density = "standard";
    const modalIcon = ( <LocalOfferIcon fontSize="small" style={{ color: "white", fontSize: 25 }} />);
   
    const modalDeleteIcon = (<WarningIcon style={{ color: "white", fontSize: 25 }}></WarningIcon>);
    const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10";
    const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10";
    const modalClasses = "w-4/5	 h-full";
    const modalDeleteItems = [
        {
            name: "description",
            type: "paragraph",
            value: `¿Estas seguro de eliminar "${modalDescription}"?`,
            order: 1,
        },
    ];
    let stepOneItems = createFormObject(categories);
    let stepTwoItems = FullWidthTabs(ingredients);
    let modalComponent;

    const handleClean = () => {
        //setIngredientsSelected([])
        //setSalesPrice(0)
    }
    const checkForm=()=>{
  
        if((!formik.values.name || formik.values.name==='') || (!formik.values.code || formik.values.code==='') || (!formik.values.description || formik.values.description==='') || (!formik.values.salesPrice || formik.values.salesPrice==='') || (!formik.values.minimumProfitMargin || formik.values.minimumProfitMargin<=0) || (!formik.values.category || formik.values.minimumProfitMargin<=0) || (ingredientsSelected.length===0) || (formik.values.days.length===0) ){
            return false
        }else{
         
            return true
        }
    }

    if (state.createIngredient) {
        modalComponent = (<IngredientsComponent show={showIngredientsModal}
            containerClasses={"w-full md:w-4/5"}
            onClose={onCloseIngredientsModal}
            setShowModal={setShowIngredientsModal}></IngredientsComponent>)
    } else if (!state.isDelete) {
        modalComponent = (
            <Modal
                show={showModal}
                onClose={onClose}
                children={
                    <Container
                        containerClassName="w-full mt-4 flex flex-col	items-end	"
                        items={[
                            {
                                type: "stepper",
                                steps: ["Datos de la Promoción", "Selecciona Ingredientes"],
                                step1: { items: stepOneItems },
                                step2: { items: stepTwoItems },
                                error:
                                    formik.errors.name ||
                                        formik.errors.salesPrice ||
                                        formik.errors.description
                                        ? true
                                        : false,
                                customFunctionInBack: handleClean
                            },
                        ]}>
                    </Container>
                }
                title={modalTitle}
                icon={modalIcon}
                background={modalIconBackground}
                containerClasses={modalClasses}
                onSubmit={formik.handleSubmit} 
                acceptIsActive={checkForm()}
                ></Modal>
        );
    } else {
        modalComponent = (<Modal show={showModal} onClose={onClose} onSubmit={submitProduct}  acceptIsActive={true}
            children={<Container containerClassName="w-full mt-4" items={modalDeleteItems}></Container>}
            title={modalTitle}
            icon={modalDeleteIcon}
            background={modalIconDeleteBackground}></Modal>
        );
    }

    return (
        <>
            <Head>
                <title>{companyName}-{promotionsTitle}</title>
            </Head>
            <LayoutMain >
            <div className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
      //className=" container mx-auto h-full overflow-y-auto pb-12"
      >
            <Container
              items={[
                  {
                    type: "masterView",
                    title:title,
                    items:products,
                    headers:isMd?[{
                        field: "name",
                        headerName: "Nombre",
                        sortable:false,
                        editable: false,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                        renderHeader: (params) => <strong>{"Nombres"}</strong>,
                        headerAlign: "center",
                        align:'center',
                        flex: 0.8,
                    },
                    {
                        field: "salePrice",
                        headerName: "Precio",
                        editable: false,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                        renderHeader: (params) => <strong>{"Precio"}</strong>,
                        valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
                        headerAlign: "center",
                        align:'center',
                        flex: 0.8,
                        type: "number",
                    },
                   
                   
                    
                    {
                        field: "from",
                        headerName: "Desde",
                        editable: false,
                        sortable:false,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                        renderHeader: (params) => <strong>{"Desde"}</strong>,
                        valueFormatter: (params) => getValidDateFormatWithHours(params.row?.initialDate),
                        align:'center',
                      headerAlign: 'center',
                        flex: 0.7,
                    },
                    {
                        field: "to",
                        headerName: "Hasta",
                        editable: false,
                        sortable:false,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                        renderHeader: (params) => <strong>{"Hasta"}</strong>,
                        valueFormatter: (params) => getValidDateFormatWithHours(params.row?.endDate),
                        align:'center',
                      headerAlign: 'center',
                        flex: 0.7,
                    },
                    {
                        field: "state",
                        headerName: "Estado",
                        editable: false,
                        sortable:false,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                        renderHeader: (params) => <strong>{"Estado"}</strong>,
                        valueFormatter: (params) =>params.row?.activeState?'Activa':'Inactiva',
                        align:'center',
                      headerAlign: 'center',
                        flex: 0.7,
                    },
                    {
                        field: "code",
                        headerName: "Código",
                        editable: false,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                        renderHeader: (params) => <strong>{"Código"}</strong>,
                        //valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
                        headerAlign: "center",
                        align:'center',
                        flex: 0.80,
                        type: "number",
                      },
                    {
                        field: "actions",
                        headerName: "",
                        editable: false,
                        disableClickEventBubbling: true,
                        sortable: false,
                        headerClassName: 'hideColumn',
                        align:'center',
                        headerAlign: 'center',
                        
                        renderHeader: (params) => <strong>{'Acciones'}</strong>,
                        flex: 0.8,
                        disableColumnMenu: true,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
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
                    ]:headers,
                    pageSize:pageSize,
                    rowsPerPageOptions:rowsPerPageOptions,
                    checkboxSelection:checkboxSelection,
                    disableSelectionOnClick:disableSelectionOnClick,
                   isLoading:isLoading,
                    density:density,
                    handleAdd:handleAdd,
                    handleEdit:handleEdit,
                    handleDelete:handleDelete,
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

export default Promotions;

