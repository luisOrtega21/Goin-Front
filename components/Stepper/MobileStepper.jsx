import React,{useEffect,useState} from 'react';

import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import MobileStepper from '@mui/material/MobileStepper';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { TextField } from "@material-ui/core";
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import Button from '@mui/material/Button';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import OrderEditProduct from '../../components/OrderEditProduct/OrderEditProduct';
import { selectOption, requiredField, valueGraterThan0, valueGraterOrEqualTo0, selectAcorrectOption, companyName, productTitle, BASE_URL_PRODUCTS_SERVICE } from "../../config/variables";
import { capitalize } from '../../utils/commonFunctions';
import { useCookie } from '../../hooks/useStorage';

export default function TextMobileStepper(props) {
  const [token] = useCookie({ key: 'goin-token' })
  const theme = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const [steps, setSteps] = React.useState([]);

  const getIngredientsToRemove = (ingredients, product) => {
    const items = [...product.ingredientsRemoved];
    let productIngredients = [];
    for(var i = 0; i < ingredientsCopy?.length; i++)
    {
      const copyIngredient = {...ingredientsCopy[i]}
      const ingredientChecked = items.filter((orderIngredient) => orderIngredient.id === ingredientsCopy[i].ingredientId);
      if(ingredientChecked.length > 0)
      {
        copyIngredient.checked = false;
      }
      else 
      {
        copyIngredient.checked = true;
      }
      productIngredients.push(copyIngredient);
    }
    return productIngredients;
  }

  const getAdditionalProducts = (additionals, product) => {
    const additionalProductsCopy = [...additionals]
    const items = product.additionals;
    let newAdditionalProducts = [];
    for(var i = 0; i < additionalProductsCopy?.length; i++)
    {
      const copyProduct = {...additionalProductsCopy[i]}
      const productChecked = items.filter((addProduct) => addProduct.id === copyProduct.id);
      if(productChecked.length > 0)
      {
        copyProduct.checked = true;
      }
      else 
      {
        copyProduct.checked = false;
      }
      
      newAdditionalProducts.push(copyProduct);
    }
    return newAdditionalProducts;
  }

  const addAllIngredientsIntoProducts = (ingredients, product) => {
    props.addAllIngredientsIntoProducts(ingredients, product);
  }

  React.useEffect(() => {
    debugger;
    const products = props.items.filter((orderItem) => orderItem.name === props.name && orderItem.old !== true);
    if(products)
    {
      Promise.all([
        fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/${products[0].productId}`, {headers: { Authorization: token }}),
        fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/GetAdditionalProducts`, {headers: { Authorization: token }}),
      ])
      .then((results) => {
        return Promise.all(results.map((result) => result.json()));
      })
      .then((data) => {
        let ingredients = data[0]?.productIngredients.map((ingredient) => {
          ingredient.ingredient.name=capitalize(ingredient.ingredient.name) 
          return  {...ingredient, checked: true, keepCustomization: false}
        });
        let additionals = data[1]?.map((product) => {
          product.name = capitalize(product.name)
          return  {...product, checked: false, keepCustomization: false}
        });

        let steps = [];
        for(var i = 0; i < products.length; i++)
        {
          const orderIngredientsCopy = [];
          const orderAdditionalProducts = [];
          ingredients.forEach((ingredient) => {
            const orderIngredient = { id: ingredient.ingredientId, 
              keepCustomization: ingredient.keepCustomization,
              checked: ingredient.checked,
              ingredient: ingredient.ingredient,
              productId: products[i].productId,
              index: i
            }
            orderIngredientsCopy.push(orderIngredient);
          })

          additionals.forEach((additional) => {
            const additionalProduct = { id: additional.id, 
              keepCustomization: additional.keepCustomization,
              checked: additional.checked,
              name: additional.name,
              productId: products[i].productId,
              index: i,
              salePrice:additional.salePrice,
              image: additional.image,
              quantitySelected: 1
            }
            orderAdditionalProducts.push(additionalProduct);
          })

          const keepCustomizationVerification = products[i]?.ingredientsRemoved.filter((oi) => oi.keepCustomization)
          const keepCustomizationVerificationProducts = products[i]?.additionals.filter((oi) => oi.keepCustomization)
          const keepCustomizationVerificationCust = products[i]?.customization?.keepCustomization
          const keepCustomizationVerificationAll = products[i]?.checkedAll?.keepCustomization

          if((products[i]?.ingredientsRemoved.length <= 0 && products[i]?.additionals.length <= 0) || 
            ( keepCustomizationVerification.length <= 0 
              && keepCustomizationVerificationProducts.length <= 0 
              && !keepCustomizationVerificationCust && !keepCustomizationVerificationAll)
            )
          {
            products[i].ingredientsRemoved = orderIngredientsCopy;
            products[i].additionals = orderAdditionalProducts;
          }
          //addAllIngredientsIntoProducts(ingredients, products[i]);
          //ingredients = getIngredientsToRemove(ingredients, products[i]);
          //additionals = getAdditionalProducts(additionals, products[i]);
          
          const step = 
          {
            id: products[i].id,
            name: products[i].name,
            productId:products[i].productId,
            customization:products[i].customization,
            ingredients: products[i].ingredientsRemoved,
            additionals: products[i].additionals,
            checkedAll: products[i].checkedAll,
            ingredientsRemoved:products[i].ingredientsRemoved
          }
          steps.push(step);
        }
        setSteps(steps);
      });
    }
  }, []);

  React.useEffect(() => 
  {
    if(steps.length > 0)
    {
      let stepsCopy = [...steps]
      const products = props.items.filter((orderItem) => orderItem.name === props.name && orderItem.old !== true);
      //stepsCopy = products;
      //let ingredientsCopy = [...stepsCopy[activeStep].ingredients]
      //let productsCopy = [...stepsCopy[activeStep].additionals];
      //ingredientsCopy = [...stepsCopy[activeStep].ingredientsRemoved]
      //productsCopy = [...stepsCopy[activeStep].additionals]; 
      //const customization = products[activeStep].customization;
      stepsCopy[activeStep].ingredients = products[activeStep].ingredientsRemoved;
      stepsCopy[activeStep].additionals =  products[activeStep].additionals;
      stepsCopy[activeStep].customization = products[activeStep].customization;
      stepsCopy[activeStep].checkedAll = products[activeStep].checkedAll
      stepsCopy[activeStep].ingredientsRemoved = products[activeStep].ingredientsRemoved
      stepsCopy = stepsCopy.map((item)=> {
        let itemC = {...item}
        if(stepsCopy[activeStep].checkedAll.value)
        {
          itemC.ingredients=stepsCopy[activeStep].ingredients
          itemC.additionals = stepsCopy[activeStep].additionals;
          itemC.customization =stepsCopy[activeStep].customization 
          itemC.checkedAll=stepsCopy[activeStep].checkedAll
          itemC.ingredientsRemoved=stepsCopy[activeStep].ingredientsRemoved
        }else {
          itemC.checkedAll.value = false;
        }
        return {...itemC}
      })
      setSteps(stepsCopy);
    }
  }, [props.items])

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  const handleChecked = (ingredient, orderItemId) => {
    props.handleIngredientsChecked(ingredient, orderItemId);
  }
  const handleCheckedAll = (ingredient, orderItemId) => {
    props.handleCheckedAll(ingredient, orderItemId);
  }

  const handleAdditionChecked = (product, orderItemId, productName, e) => {
    e.stopPropagation();
    props.handleAdditionChecked(product, orderItemId, productName);
  }

  const maxSteps = steps.length;

  return (
    <Box sx={{  flexGrow: 1 }}>
        <div className="flex items-center pt-6 pl-6 pr-6 ">
          <h1 className="text-lg w-52	text-center	mt-6 md:text-xl w-full 	">Personalizar {steps[activeStep]?.name} - {activeStep + 1}/{maxSteps}</h1>
        </div> 
        <hr />     
        <div className="w-full  flex flex-col justify-center items-center text-center mt-4 ">
       
          <div className="w-full">
            <h2 className="text-lg">Selección de Ingredientes</h2> 
            <div className={steps[activeStep]?.ingredients?.length>2?"w-full  justify-center items-center text-center mt-2 grid grid-cols-2  pr-8 pl-8 md:grid-cols-3":"w-full  justify-center items-center text-center mt-2 grid grid-cols-1 justify-items-center pr-8 pl-8 "}>
              {steps[activeStep]?.ingredients?.map((ingredientItem, index) => (
                <FormControlLabel control={<Checkbox checked={ingredientItem.checked} onChange={(e)=> handleChecked(ingredientItem, steps[activeStep].id)} />} label={ingredientItem.ingredient?.name} />
              ))}
          </div>
          <div className='w-full'>  {props.showEmptyMessage ? props.emptyItemsMessage : null }</div>
          </div>
          <div className="w-full mt-2">
            <h2 className="text-lg">Productos Adicionales</h2> 
            <div className="w-full flex flex-col justify-center items-center text-center mt-2">
              {steps[activeStep]?.additionals?.map((additional, index) => (
                <FormControlLabel control={<Checkbox onClick={(e) => e.stopPropagation()} checked={additional.checked} onChange={(e)=> handleAdditionChecked(additional, steps[activeStep].id, props.name, e)} />} label={additional?.name} />
              ))}
          </div>
          </div>
          <div className="w-full mt-4 mb-4">
            <TextField
              key={props.index}
              onChange={(e)=>props.handleCustomization(e,steps[activeStep])}
              label="Especificaciones "
              id="outlined-basic" 
              InputLabelProps={{ shrink: true }}
              variant="outlined"
              multiline
              maxRows={4}
              inputProps={{
                maxLength: 100,
              }}
              className="w-full md:w-3/4"
              name='customization'
              value={steps[activeStep]?.customization.value}
            ></TextField>   
          </div>
          <div className="w-full flex flex-col justify-center items-center text-center mt-2">
            {steps[activeStep]?.id === props.items[0].id ? <FormControlLabel control={<Checkbox checked={steps[activeStep]?.checkedAll.value} onClick={(e) => e.stopPropagation()} onChange={(e)=> handleCheckedAll(steps[activeStep])} />} label='Aplicar para todos' />:null}
          </div>
      </div>
      <MobileStepper
        variant="text"
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
        nextButton={
          <Button
            size="small"
            onClick={handleNext}
            disabled={activeStep === maxSteps - 1}
          >
            Siguiente
            {theme.direction === 'rtl' ? (
              <KeyboardArrowLeft />
            ) : (
              <KeyboardArrowRight />
            )}
          </Button>
        }
        backButton={
          <Button size="small" onClick={handleBack} disabled={activeStep === 0}>
            {theme.direction === 'rtl' ? (
              <KeyboardArrowRight />
            ) : (
              <KeyboardArrowLeft />
            )}
            Anterior
          </Button>
        }
      />
      
    </Box>
  );
}