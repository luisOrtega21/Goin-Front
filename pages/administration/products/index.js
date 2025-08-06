import React, { useState, useEffect, useReducer } from "react";
import { useFormik } from 'formik';
import MasterView from "../../../components/MasterView/MasterView";
import Footer from "../../../components/Footer/Footer";
import EditIcon from "@material-ui/icons/Edit";
import DeleteOutlineOutlinedIcon from "@material-ui/icons/DeleteOutlineOutlined";
import currencyFormatter from "../../../utils/formats/currencies/col";
import Modal from "../../../components/Modals/Modal";
import Container from "../../../components/Containers/Container";
import LocalCafeRoundedIcon from "@material-ui/icons/LocalCafeRounded";
import WarningIcon from "@material-ui/icons/Warning";
import LayoutMain from '../../../components/layouts/LayoutMain'
import IngredientsComponent from "../../../components/IngredientsComponent/IngredientsComponent";
import { selectOption, requiredField, valueGraterThan0, valueGraterOrEqualTo0, selectAcorrectOption, companyName, productTitle, BASE_URL_PRODUCTS_SERVICE } from "../../../config/variables";
import Head from 'next/head'
import { groupProductsByCategory, handleCurrencyChange,parseCookie } from '../../../utils/commonFunctions'
import { useCookie } from "../../../hooks/useStorage";
import { Code } from "@material-ui/icons";
import { alertService } from "../../../service/AlertService";
import useUser from "../../../hooks/useUser";
import useMediaQuery from "../../../hooks/useMediaQuery";
import defaultImage from '../../../public/images/defaultImage.jpg'
import CategoryComponent from "../../../components/CategoryComponent/CategoryComponent";

const initialState = {
    id: "",
    salesPrice: "",
    name: "",
    description: "",
    minimumProfitMargin: 0,
    category: "",
    code:'',
    image:'',
    activeState:true,
    isAdd: false,
    isEdit: false,
    isDelete: false,
    createIngredient: false,
    createCategory:false,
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
        case 'createCategory':
            return action.payload;
        case "checked":
            return action.payload;
        default:
            return state;
    }
};

const Products = () => {
    //Reducer
    const [state, dispatch] = useReducer(reducer, initialState);

    const getProductsCategory = (params) => {
        return `${params.value?.name || ""} `;
    };

    //UseStates
    const [products, setProducts] = useState([]);
    const [ingredients, setIngredients] = useState([]);
    const isSm = useMediaQuery(' (min-width: 640px)');
       const isMd = useMediaQuery(' (max-width: 768px)');
    const [lastStepValue,setLastStepValue]=useState(0)
    const {isAdmin}=useUser()
    const [productsWithCategory,setProductsWithCategory]=useState([])
   const [productsOrderbyCategory,setProductsOrderByCategory]=useState([])
   const [tabValue, setTabValue] = useState(0)
   const [ingredientsSelected, setIngredientsSelected] = useState([]);
    const [ingredientsChecked, setIngredientsChecked] = useState([]);
    const [categories, setCategories] = useState([{ id: 0, name: selectOption }]);
    const [showModal, setShowModal] = useState(false);
    const [showIngredientsModal, setShowIngredientsModal] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalDescription, setModalDescription] = useState("");
    const [salesPrice, setSalesPrice] = useState(0)
    const [token] = useCookie({key: 'goin-token'})
    const [isLoading,setIsLoading]=useState(true)
    const [headers, setHeaders] = useState([{
        field: "name",
        headerName: "Nombre",
        editable: false,
        renderHeader: (params) => <strong>{"Nombre"}</strong>,
        headerAlign: "center",
        align:'center',
        flex: 0.8,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
    },
    {
        field: "salePrice",
        headerName: "Precio",
        editable: false,
        renderHeader: (params) => <strong>{"Precio"}</strong>,
        valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
        headerAlign: "center",
        align:'center',
        flex: 0.8,
        type: "number",
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
    },
    {
        field: "description",
        headerName: "Descripción",
        editable: false,
        renderHeader: (params) => <strong>{"Descripción"}</strong>,
        headerAlign: "center",
        align:'center',
        flex: 1,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
    },
    {
        field: "productType",
        headerName: "Categoria",
        editable: false,
        renderHeader: (params) => <strong>{"Categoría"}</strong>,
        valueGetter: getProductsCategory,
        headerAlign: "center",
        align:'center',
        flex: 0.7,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
    },
    {
        field: "isActive",
        headerName: "isActive",
        editable: false,
        renderHeader: (params) => <strong>{"Estado"}</strong>,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
        
        valueFormatter: (params) =>params.row?.activeState?'Activa':'Inactiva',
        headerAlign: "center",
        align:'center',
        flex: 0.80,
        type: "number",
      },
    {
        field: "code",
        headerName: "Código",
        editable: false,
        renderHeader: (params) => <strong>{"Código"}</strong>,
        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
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
        renderHeader: (params) => <strong>{'Acciones'}</strong>,
        headerAlign: "center",
        align:'center',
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
            image:state.image,
            activeState:state.activeState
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


    const savePreviousData=(data)=>{
        let ingredientsCopy = [...productsWithCategory]
                  
        let productIngredients = [];
      
       const ing= data[0]?.map((pi) => {
         
        
          
            const ingredientChecked = ingredientsCopy.filter((ingredient) => ingredient.id === pi.id && ingredient.checked===true)
          
        
            if (ingredientChecked.length > 0) {
               


                pi.checked = true;
                pi.quantitySelected = ingredientChecked[0].quantitySelected;
               
        }else{
            { pi.checked = false; }
            
        }
        return pi;});

        const allCategoryProducts = ing.map((product) => ({
            ...product,
            name: capitalize(product.name),
            category: 'Todos',
            
            
          }));
          const allProducts = [...allCategoryProducts, ...ing];
        
        setProductsWithCategory(allProducts)
        setProductsOrderByCategory(groupProductsByCategory(allProducts))
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!showModal && !showIngredientsModal && !showCategoryModal) {
                Promise.all([
                    fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/GetAllProductAsync`, {headers: { Authorization: token }}),
                    fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/ProductType`, {headers: { Authorization: token }}),
                    fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Ingredient/GetIngredientAll`, {headers: { Authorization: token }}),
                ])
                    .then((results) => {
                        return Promise.all(results.map((result) => result.json()));
                    })
                    .then((data) => {
                     
                        const dataToUpperCase = data[0].map((item) => (
                            {
                                id: item.id,
                                name: capitalize(item.name),
                                description: capitalize(item.description),
                                salePrice: item.salePrice,
                                quantity: item.quantity,
                                productType: {
                                    id: item.productType.id,
                                    name: capitalize(item.productType.name)
                                },
                                minimumProfitMargin: item.minimumProfitMargin,
                                discount: item.discount,
                                productIngredients: item.productIngredients,
                                code:item.code,
                                activeState:item.activeState,
                                image:item.image,
                            }
                        ))
                        setProducts(dataToUpperCase);
                      
                        setCategories(data[1]?.filter((categories)=>categories.name!=='Promocion').concat({ id: 0, name: selectOption }));
                        const result = data[2].map((info) => {
                            return { ...info};
                        });
                      
                        const allCategoryProducts = data[2].map((product) => ({
                            ...product,
                            name: capitalize(product.name),
                            category: 'Todos',
                         
                            
                          }));
                      
                          const allProducts = [...allCategoryProducts, ...result];

                          setProductsOrderByCategory(groupProductsByCategory(allProducts));
                          setProductsWithCategory(allProducts);
                          setIsLoading(false)
                   
                    });
            }
        }, 100)
        return () => clearTimeout(timer);
    }, [showModal]);

    useEffect(() => {
        if (showModal) {
            Promise.all([fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Ingredient/GetIngredientsIsActive`,{headers: { Authorization: token }})])
                .then((results) => {
                    return Promise.all(
                        results.map((result) => {
                            return result.json();
                        })
                    );
                })
                .then((data) => {
                    const result = data[0].map((info) => {
                        return { ...info, checked: false, quantitySelected: 0 };
                    });
                    const allCategoryProducts = data[0].map((product) => ({
                        ...product,
                        name: capitalize(product.name),
                        category: 'Todos',
                         checked: false, quantitySelected: 0
                        
                      }));
                  
                      const allProducts = [...allCategoryProducts, ...result];
                      setProductsOrderByCategory(groupProductsByCategory(allProducts));
                      setProductsWithCategory(allProducts);
                    //setIngredients(allProducts);
                    //setIngredients(result);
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
                    let ingredientsCopy = [...productsWithCategory]
                  
                    let productIngredients = [];
                  
                    data[0].productIngredients?.map((pi) => {
                     
                      
                        const ingredientChecked = ingredientsCopy.filter((ingredient) => ingredient.id === pi.ingredient.id)
                    
                        if (ingredientChecked.length > 0) {
                            ingredientChecked.forEach((prod)=>{
                                const ingredientIndex = ingredientsCopy.indexOf(prod)
                                let temp_ingredient = { ...ingredientsCopy[ingredientIndex] }
                                temp_ingredient.checked = true
                                temp_ingredient.quantitySelected = pi.quantity
                                ingredientsCopy[ingredientIndex] = temp_ingredient;
                            })
                          
                           
                            setProductsWithCategory(ingredientsCopy)
                            setProductsOrderByCategory(groupProductsByCategory(ingredientsCopy))
                    }});
                   
                    //setIngredientsSelected([...ingredientsSelected, ...productIngredients])
                });
        }
    }, [state.isEdit]);

    useEffect(() => {
        if (showModal && !showIngredientsModal) {
            Promise.all([
                fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Ingredient/GetIngredientsIsActive`, {headers: { Authorization: token }}),
            ])
                .then((results) => {
                    return Promise.all(results.map((result) => result.json()));
                })
                .then((data) => {
                  
                    savePreviousData(data)
                
                    
                })
        }
    }, [showIngredientsModal]);


    useEffect(() => {
        if (showModal && !showCategoryModal) {
            Promise.all([
                fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Ingredient/GetIngredientsIsActive`, {headers: { Authorization: token }}),
                fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/ProductType`, {headers: { Authorization: token }}),
                
            ])
                .then((results) => {
                    return Promise.all(results.map((result) => result.json()));
                })
                .then((data) => {
                   
                    savePreviousData(data)
                    setCategories(data[1]?.filter((categories)=>categories.name!=='Promocion').concat({ id: 0, name: selectOption }));
                  
                })
        }
    }, [showCategoryModal]);

    const handleDelete = (params) => {
        const productName = params.row===undefined?params.name:params.row.name;
        const rowValues = params.row===undefined?params:params.row;
        setModalTitle("Eliminar Producto");
        setModalDescription(productName);
        const payload = {
            isEdit: false,
            isDelete: true,
            isAdd: false,
            id: rowValues["id"],
        };

        dispatch({ type: "delete", payload: payload });
        setIngredientsSelected([]);
        setShowModal(true);
    };

    const handleAdd = () => {
        dispatch({
            type: "add",
            payload: {
                isAdd: true,
                isEdit: false,
                isDelete: false,
                activeState:formik.values.activeState,
                id: state.id,
                category: categories[categories.length - 1]?.id,
                createIngredient: false
            },
        });
        setModalTitle("Agregar Producto");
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
        setLastStepValue(0)
    };

    const onCloseIngredientsModal = () => {
        const payload = {
            id: state.id,
            salesPrice: formik.values.salesPrice,
            name: formik.values.name,
            description: formik.values.description,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            category: formik.values.category,
            code:formik.values.code,
            image:state.image,
            activeState:state.activeState,
            isAdd: state.isAdd,
            isEdit: state.isEdit,
            isDelete: state.isDelete,
            createIngredient: false,
            createCategory:false
        }

        dispatch({ type: "createIngredients", payload: payload });
        setShowModal(true);
        setShowIngredientsModal(false);
    }
    const onCloseCategoryModal = () => {
        const payload = {
            id: state.id,
            salesPrice: formik.values.salesPrice,
            name: formik.values.name,
            description: formik.values.description,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            category: formik.values.category,
            code:formik.values.code,
            image:state.image,
            activeState:state.activeState,
            isAdd: state.isAdd,
            isEdit: state.isEdit,
            isDelete: state.isDelete,
            createIngredient: false,
            createCategory:false
        }

        dispatch({ type: "createCategory", payload: payload });
        setShowModal(true);
        setShowCategoryModal(false);
    }
    const submitProduct = async (event) => {
        if (state.id === undefined || state.id == "undefined") {
            return;
        }
        if (state.isEdit) {
            const ingredientes = [];
            ingredientsSelected.map((is, index) => {
                ingredientes.push({
                    IngredientId: is.id,
                    Quantity: is.quantitySelected,
                });
            });
            const productTypeName=categories.find((category)=>category.id===formik.values.category)

            const res = await fetch(
                `${BASE_URL_PRODUCTS_SERVICE}/api/Product/${state.id}`,
                {
                    body: JSON.stringify({
                        name: formik.values.name,
                        description: formik.values.description,
                        salePrice: formik.values.salesPrice,
                        minimumProfitMargin: formik.values.minimumProfitMargin,
                        id: state.id,
                        image:formik.values.image,
                        code:formik.values.code,
                        ProductType: { id: formik.values.category ,name:productTypeName?.name},
                        activeState:formik.values.activeState,
                        productTypeId:formik.values.category,
                        productIngredients: productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos").map((ingredient) => {
                            return {
                                productId: state.id,
                                quantity: ingredient.quantitySelected,
                                ingredientId: ingredient.id,
                                name:ingredient.name,
                                Code:ingredient.code,
                               
                            }

                        }),
                    }),
                    headers: {
                        accept: "*/*",
                        "Content-Type": "application/json-patch+json",
                        Authorization: token
                    },
                    method: "PUT",
                }
            ).then((res) => {
                if(res.status===400){
                   return  res.text().then(text => {
          
                        alertService.error(text)
                        setShowModal(false);
                        dispatch({ type: "close" })
                        setLastStepValue(0)
                    })
                     
                }else if(res.status===201 || res.status===200 || res.status===204  ){
                    dispatch({ type: "close" });
                    setShowModal(false);
                    alertService.success('Producto actualizado correctamente.');
                    setLastStepValue(0)
                }
            }).catch((error) => {
               console.log(error)
               setLastStepValue(0)
                });

           
        } else if (state.id === "" && !state.isDelete) {
            let ingredientsSel=productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos")
        
            const ingredients = ingredientsSel.map((item, index) => {
               
                return {
                    IngredientId: item.id,
                    name:item.name,
                    Code:item.code,
                    Quantity: item.quantitySelected,
                };
            });
            
            const productTypeName=categories.find((category)=>category.id===formik.values.category)
try{
    const res = await fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product`, {
        body: JSON.stringify({
            name: formik.values.name,
            description: formik.values.description,
            salePrice: formik.values.salesPrice,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            activeState:formik.values.activeState,
            code:formik.values.code,
            ProductType: { id: formik.values.category ,name:productTypeName?.name},
            productTypeId:formik.values.category,
            ProductIngredients: ingredients,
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
        alertService.success('Producto creado correctamente.');
        setLastStepValue(0)
    }else{
         res.text().then(text => {
          
            alertService.error(text)
            setShowModal(false);
            dispatch({ type: "close" })
            setLastStepValue(0)})
    }
}catch(error){
    console.log(error)
    setLastStepValue(0)
    //alertService.error('No se ha podido crear el producto correctamente.')

}
            
        } else {
            try{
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
                    alertService.success('Producto eliminado correctamente.');
                }else{
                     res.text().then(text => {
                      
                        alertService.error(text)
                        setShowModal(false);
                        dispatch({ type: "close" })})
                }
            }catch(error){
                console.log(error)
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

        let ingredientsCopy = [...productsWithCategory];
        const ingredientChecked = ingredientsCopy.filter((ingredient) => ingredient.id === item.id)
    
        if (ingredientChecked.length > 0) {
            ingredientChecked.forEach((prod)=>{
                const ingredientIndex = ingredientsCopy.indexOf(prod)
                let temp_ingredient = { ...ingredientsCopy[ingredientIndex] }
                temp_ingredient.checked = true
                temp_ingredient.quantitySelected = item.quantitySelected
                ingredientsCopy[ingredientIndex] = temp_ingredient;
            })
          
            //setIngredientsChecked(ingredientsCopy)
            setProductsWithCategory(ingredientsCopy)
            setProductsOrderByCategory(groupProductsByCategory(ingredientsCopy))
        } else {
           
            setProductsWithCategory([...productsWithCategory, item]);
            setProductsOrderByCategory(groupProductsByCategory(productsWithCategory));
        }
    };

 let orderProducts = productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos")
 
 

    const handleFinalAmount = (total) => {
        setSalesPrice(total)
    }

    const createIngredients = () => {
        const payload = {
            id: state.id,
            salesPrice: formik.values.salesPrice,
            code:formik.values.code,
            name: formik.values.name,
            description: formik.values.description,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            category: formik.values.category,
            activeState:formik.values.activeState,
            image:formik.values.image,
            isAdd: state.isAdd,
            isEdit: state.isEdit,
            isDelete: state.isDelete,
            createIngredient: true
        }
        dispatch({ type: "createIngredients", payload: payload });
        setShowModal(false);
        setShowIngredientsModal(true);
    }
    const createCategory = () => {
        const payload = {
            id: state.id,
            salesPrice: formik.values.salesPrice,
            code:formik.values.code,
            name: formik.values.name,
            description: formik.values.description,
            minimumProfitMargin: formik.values.minimumProfitMargin,
            category: formik.values.category,
            activeState:formik.values.activeState,
            image:formik.values.image,
            isAdd: state.isAdd,
            isEdit: state.isEdit,
            isDelete: state.isDelete,
            createIngredient: false,
            createCategory:true,
        }
        dispatch({ type: "createCategory", payload: payload });
        setShowModal(false);
        setShowCategoryModal(true);
    }
    const eachQuantityCost = productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos").map(ingredients => {
        return ingredients.quantitySelected * ingredients.cost
    })

    if (eachQuantityCost.length > 0) {
        const costs = eachQuantityCost?.reduce((a, b) => a + b);
        const percentage = (costs * formik.values.minimumProfitMargin) / 100;
        marginDiff = ((costs + percentage) > formik.values.salesPrice) ? true : false;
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
      
    const FullWidthTabs = (ingredients) => {
   
       
         
 
       let group = ingredients.reduce((r, a) => {
        r[a?.category] = [...(r[a?.category] || []), a];
        return r;
      }, {});

     
        return [
            //{
                //type: "categoryTabs",
                //items: ingredients,
                //itemsGroup:group,
                //itemsSelected: ingredientsSelected,
                //order: 2,
                //handleToggle: handleToggle,
                //handleItemsSelected: handleIngredientsSelected,
                //columns:['Nombre','Precio','Acciones'],
                //columnsClassName:'grid grid-cols-3 justify-items-center justify-center	items-center'
           
            //},
            {
                type: "categoryTabs",
                items: productsWithCategory,
                itemsGroup:productsOrderbyCategory,
                itemsSelected: ingredientsSelected,
                order: 2,
                handleToggle: handleToggle,
                handleItemsSelected: handleIngredientsSelected,
                value: tabValue,
                changeTab: changeTab,
                columns:['Nombre','Precio','Acciones'],
                columnsClassName:'grid grid-cols-3 justify-items-center justify-center	items-center'
           
            },
            {
                type: '',
                containerItems: [
                    {
                        type: "paragraph",
                        value: "Selecciona los ingredientes",
                        order: 1,
                        className: "hidden md:block mb-5 text-xs md:text-base",
                    },{
                        type: "button",
                        value: "Crear ingrediente",
                        order: 2,
                        className: " mb-5 text-xs  border-b-2 hover:border-blue-400	  md:text-base ",
                        visible:isAdmin?true:false,
                        onClick:()=>createIngredients()
                    },
                  
                ],
                order: 1,
                className: 'flex flex-row justify-center items-center md:flex md:flex-row md:justify-between md:items-center',
            },
            {
                type: '',
                containerItems: [
                   {
                        type: "searcher",
                       
                        order: 2,
                        
                       
                        onClick:()=>changeTabAutomatic(),
                        onChange:(e)=>handleSearch(e)
                    },
                  
                ],
                order: 1,
                className: 'flex flex-row justify-center items-center md:flex md:flex-row md:justify-end md:items-center',
            },
            {
                type: 'totalCounter',
                total: eachQuantityCost,
                marginDiff: marginDiff,
                handleFinalAmount: handleFinalAmount
            }
        ];
    };


const addBothCategories=(params)=>{
  
    const  productsFiltered=productsWithCategory.filter((prod) => prod.checked && prod.category !== "Todos")
    const sameProductDiffCategory=productsFiltered.find((prod)=>prod.id===params.row.id)
 
    return `${capitalize(sameProductDiffCategory.category)}/${capitalize(params.row.category)}`
}

    const createResumeObject=(ingredients)=>{
const a=productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos")

return [
    {
        type: "masterView",
        title:'Resumen de ingredientes',
        items:productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos"),
        headers:isMd?[{
            field: "name",
            headerName: "Nombre",
            editable: false,
            sortable:false,
            renderHeader: (params) => <strong>{"Nombre"}</strong>,
            valueFormatter: (params) =>`${capitalize(params.row.name)} x ${params.row.quantitySelected}`,
            headerAlign: "center",
            align:'center',
            flex: 0.5,
            
        },
        {
            field: "salePrice",
            headerName: "Precio",
            editable: false,
            sortable:false,
            headerClassName: 'hideColumn',
            renderHeader: (params) => <strong>{"Precio"}</strong>,
            valueFormatter: (params) =>`(${capitalize(params.row.presentation)}  * ${currencyFormatter.format(Number(params.row.cost))})`,
            headerAlign: "center",
            align:'center',
            flex: 0.5,
            type: "number",
           
        },
       
       
        
      ]:[{
        field: "name",
        headerName: "Nombre",
        editable: false,
        sortable:false,
        renderHeader: (params) => <strong>{"Nombre"}</strong>,
        valueFormatter: (params) =>`${capitalize(params.row.name)}`,
        headerAlign: "center",
        align:'center',
        flex: 0.5,
        
    },{
        field: "category",
        headerName: "Categoria",
        editable: false,
        sortable:false,
        renderHeader: (params) => <strong>{"Categoría"}</strong>,
        valueFormatter: (params) =>addBothCategories(params),
        headerAlign: "center",
        align:'center',
        flex: 0.5,
        
    },{
        field: "presentation",
        headerName: "Presentación",
        editable: false,
        sortable:false,
        renderHeader: (params) => <strong>{"Presentación"}</strong>,
        valueFormatter: (params) =>`${capitalize(params.row.presentation)}`,
        headerAlign: "center",
        align:'center',
        flex: 0.5,
        
    },
    ,{
        field: "quantitySelected",
        headerName: "Cantidad",
        editable: false,
        sortable:false,
        renderHeader: (params) => <strong>{"Cantidad"}</strong>,
        
        headerAlign: "center",
        align:'center',
        flex: 0.5,
        
    },
    {
        field: "salePrice",
        headerName: "Precio",
        editable: false,
        sortable:false,
        headerClassName: 'hideColumn',
        renderHeader: (params) => <strong>{"Precio"}</strong>,
        valueFormatter: (params) => currencyFormatter.format(Number(params.row.cost)),
        headerAlign: "center",
        align:'center',
        flex: 0.5,
        type: "number",
       
    },
   
   
    
  ],
        //pageSize:pageSize,
        //rowsPerPageOptions:rowsPerPageOptions,
        checkboxSelection:checkboxSelection,
        disableSelectionOnClick:disableSelectionOnClick,
      
        density:density,
        //handleAdd:handleAdd,
        handleEdit:handleEdit,
        handleDelete:handleDelete,
        //showMobileSlider:true,
        //showSearcher:true,
        showDataGrid:true,
      },  
      {
        type: 'totalCounter',
        total: eachQuantityCost,
        //marginDiff: marginDiff,
        className:'pr-4',
        handleFinalAmount: handleFinalAmount
    }                  
]
    }
    const checkFieldValidation = (value, touched) => {
        if (touched && value) {
            return true;
        } else {
            return false;
        }
    };
   
 
    const createFormObject = (categories) => {
        let formItems = [
            {
                name: "createCategoryForm",
                type: "horizontalForm",
                formClassName:isSm?'flex flex-col items-center lg:flex-row flex-wrap w-3/4 ':'flex flex-col items-center w-full',
                //className: "flex flex-col items-center w-full md:flex-row flex-wrap",
               className:isSm?'flex flex-row items-center lg:flex flex-row items-center	':'flex flex-col items-center',
               extaItemsFormClassName:isSm?'flex flex-col items-center w-1/5 md:w-1/3		':'flex flex-col items-center w-4/5		',
                order: 2,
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
                        readOnly: false,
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
                        minLength: 2,
                        maxLength: 10,
                        readOnly: false,
                        prefix:' ',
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
                        //onChange: { value: formik.handleChange },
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
                        helperText: {value: formik.errors.category},
                        error:{value: checkFieldValidation(formik.errors.category, formik.touched.category)},
                        onChange: { value: formik.handleChange },
                        onBlur: { value: formik.handleBlur },
                        handleId: true
                    },
                    {
                        name: "code",
                        type: "text",
                        order: 1,
                        labelText: "Código",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
                        
                        minLength: 2,
                        maxLength: 10,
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
                    },
                    {
                        name: "activeState",
                        type: "checkBox",
                        labelText: "Producto activo:",
                        labelClassName: "inline w-4/12 mt-2",
                        inputContainerClassName: "mt-5 mb-5 w-4/5 h-12 inline-block lg:w-6/12	",
                        inputClassName: "w-full",
                        controlClasses: 'w-full md:w-8/12',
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
                        className:'rounded-md w-52	h-52 object-cover',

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
            {
                type: '',
                containerItems: [
                    {
                        type: "paragraph",
                        value: "Complete los siguientes campos",
                        order: 1,
                        className: "hidden md:block mb-5 text-xs md:text-base",
                    },{
                        type: "button",
                        value: "Crear categoría",
                        order: 2,
                        className: " mb-5 text-xs  border-b-2 hover:border-blue-400	  md:text-base ",
                        visible:isAdmin?true:false,
                        onClick:()=>createCategory()
                    },
                  
                ],
                order: 1,
                className:'flex flex-row justify-center items-center md:flex md:flex-row md:justify-between md:items-center',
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
            code:rowValues["code"],
            image:rowValues["image"],
            activeState:rowValues['activeState'],
            isEdit: true,
            isAdd: false,
            isDelete: false,
            createIngredient: false
        };
        dispatch({ type: "edit", payload: payload });
        setModalTitle("Editar Producto");
        setShowModal(true);
        setIngredientsSelected([]);
    };

    //Properties
    const title = "Productos";
    const disableSelectionOnClick = true;
    const pageSize = 5;
    const rowsPerPageOptions = [2];
    const checkboxSelection = false;
    const density = "standard";
    const modalIcon = (<LocalCafeRoundedIcon style={{ color: "white", fontSize: 25 }} ></LocalCafeRoundedIcon>);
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
    let stepThreeItems=createResumeObject(ingredients)
    let modalComponent;

    const handleClean = () => {
        //setIngredientsSelected([])
        //setSalesPrice(0)
    }
const checkForm=()=>{
    let ingredients=productsWithCategory.filter((prod) => prod.checked && prod.category === "Todos")
    if((!formik.values.name || formik.values.name==='') || (!formik.values.code || formik.values.code==='') || (!formik.values.description || formik.values.description==='') || (!formik.values.salesPrice || formik.values.salesPrice==='') || (!formik.values.minimumProfitMargin || formik.values.minimumProfitMargin<=0) || (!formik.values.category || formik.values.minimumProfitMargin<=0) || (ingredients.length===0) ){
        return false
    }else{
     
        return true
    }
}
const lastStep=(lasStep)=>{
    setLastStepValue(lasStep)
}
    if (state.createIngredient) {
        modalComponent = (<IngredientsComponent show={showIngredientsModal}
            containerClasses={"w-full md:w-4/5"}
            onClose={onCloseIngredientsModal}
            setShowModal={setShowIngredientsModal}></IngredientsComponent>)
    }else if(state.createCategory){
        modalComponent = (<CategoryComponent show={showCategoryModal}
            containerClasses={"w-full md:w-4/5"}
            onClose={onCloseCategoryModal}
            setShowModal={setShowCategoryModal}></CategoryComponent>)
    } else if (state.isEdit) {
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
                                steps: ["Datos del Producto","Resumen de ingredientes", "Selecciona Ingredientes"],
                                step1: { items: stepOneItems },
                                step2: { items: stepThreeItems },
                                step3: { items: stepTwoItems },
                                lastStep:lastStep,
                                lastStepValue:lastStepValue,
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
                icon={isMd?null:modalIcon}
                background={isMd?null:modalIconBackground}
                containerClasses={modalClasses}
                onSubmit={formik.handleSubmit}
                acceptIsActive={checkForm()}
                 ></Modal>
        );
    }
    else if(state.isAdd){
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
                                steps: ["Datos del Producto", "Selecciona Ingredientes"],
                                step1: { items: stepOneItems },
                                step2: { items: stepTwoItems },
                                lastStep:lastStep,
                                lastStepValue:lastStepValue,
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
                icon={isMd?null:modalIcon}
                background={isMd?null:modalIconBackground}
                containerClasses={modalClasses}
                onSubmit={formik.handleSubmit}
                acceptIsActive={checkForm()}
                 ></Modal>
        );
    }
    else {
        modalComponent = (<Modal show={showModal} onClose={onClose} onSubmit={submitProduct}
            children={<Container containerClassName="w-full mt-4" items={modalDeleteItems}></Container>}
            title={modalTitle}
            icon={modalDeleteIcon}
            background={modalIconDeleteBackground}
            acceptIsActive={true}
            ></Modal>
        );
    }

    return (
        <>
            <Head>
                <title>{companyName}-{productTitle}</title>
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
                        editable: false,
                        renderHeader: (params) => <strong>{"Nombre"}</strong>,
                        headerAlign: "center",
                        align:'center',
                        flex: 0.8,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                    },
                    {
                        field: "salePrice",
                        headerName: "Precio",
                        editable: false,
                        renderHeader: (params) => <strong>{"Precio"}</strong>,
                        valueFormatter: ({ value }) => currencyFormatter.format(Number(value)),
                        headerAlign: "center",
                        align:'center',
                        flex: 0.8,
                        type: "number",
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                    },
                   
                   
                    {
                        field: "isActive",
                        headerName: "isActive",
                        editable: false,
                        renderHeader: (params) => <strong>{"Estado"}</strong>,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
                        
                        valueFormatter: (params) =>params.row?.activeState?'Activa':'Inactiva',
                        headerAlign: "center",
                        align:'center',
                        flex: 0.80,
                        type: "number",
                      },
                    {
                        field: "code",
                        headerName: "Código",
                        editable: false,
                        renderHeader: (params) => <strong>{"Código"}</strong>,
                        cellClassName:(params)=>params.row?.activeState?null:'promotionStatus',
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
                        renderHeader: (params) => <strong>{'Acciones'}</strong>,
                        headerAlign: "center",
                        align:'center',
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
                    }]:headers,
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

export default Products;

