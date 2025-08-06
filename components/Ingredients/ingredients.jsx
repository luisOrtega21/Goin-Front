import {useFormik} from 'formik';
import useIngredients from "../../repositories/useIngredients";
import { requiredField } from "../../config/variables";
import {selectAcorrectOption} from '../../config/variables'
import useUser from '../../hooks/useUser';

function IngredientsComponent({state}) {

  const {isAdmin}=useUser()

    const formik = useFormik({
        initialValues: {
            name: state.name, 
            presentation:state.presentation,
            category:state.category,
            quantity:state.quantity,
            cost:state.cost,
        },
        enableReinitialize: true,
        validate: (values) => {
          
            const errors = {}
            if(!values.name){
                errors.name = requiredField;
            }
            
            if(!values.quantity){
                errors.quantity = requiredField;
            }
            if(!values.cost){
                errors.cost = requiredField;
            }
            if(values.presentation ===selectOption){
              errors.presentation = selectAcorrectOption;
          }
          if(values.category===selectOption){
            errors.category = selectAcorrectOption;
        }  
            return errors;
        },
        onSubmit: (values) => {
        
          submitClient();
        },
    })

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
              controlClasses:'w-1/2',
              labelClassName: "inline w-4/12 mt-2",
              inputContainerClassName: "mt-5 mb-5 w-1/2 h-12 inline-block",
              inputClassName:"w-full",
              minLength: 2,
              maxLength: 30,
              required: true, 
              readOnly: false,
              helperText: {value: formik.errors.name},
              error:{value: checkFieldValidation(formik.errors.name, formik.touched.name)}, 
              value:{value: formik.values.name},
              onChange:{value: formik.handleChange},
              onBlur:{value: formik.handleBlur}, 
            },
            {
              name: "presentation", 
              type: "select", 
              order: 2,
              labelText: "Selecciona la presentación.",
              inputContainerClassName: "mt-5 mb-5 w-1/2 h-12 inline-block ",
              labelClassName: "block w-56 mb-2",
              inputClassName: "w-full ",
              controlClasses:'w-1/2',
              options: options,
              value: formik.values.presentation,
              readOnly: false,
              helperText: {value: formik.errors.presentation},
              error:{value: checkFieldValidation(formik.errors.presentation, formik.touched.presentation)}, 
              onChange: { value: formik.handleChange },
              onBlur: { value: formik.handleBlur },
              handleId:false
              
            },
            {
                name: "category", 
                type: "select", 
                order: 2,
                labelText:"selecciona la categoría.", 
                labelClassName: "block w-56 mb-2",
                inputContainerClassName: "mt-5 mb-5 w-1/2 h-12 inline-block ",
                inputClassName: "w-full ",
                controlClasses:'w-1/2',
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
                type: "number", 
                order: 2,
                labelText:"Cantidad", 
                controlClasses:'w-1/2',
                labelClassName: "inline w-4/12 mt-2",
                inputContainerClassName: "mt-5 mb-5 w-1/2 h-12 inline-block",
                inputClassName:"w-full",
                minLength: 2,
                maxLength: 10,
                required: true, 
                readOnly:!isAdmin?true:false,
                helperText: {value: formik.errors.quantity},
                error:{value: checkFieldValidation(formik.errors.quantity, formik.touched.quantity)}, 
                value:{value: formik.values.quantity},
                onChange:{value: formik.handleChange},
                onBlur:{value: formik.handleBlur}, 
               
              },
              {
                name: "cost", 
                type: "number", 
                order: 2,
                labelText:"Precio", 
                controlClasses:'w-1/2',
                labelClassName: "inline w-4/12 mt-2",
                inputContainerClassName: "mt-5 mb-5 w-1/2 h-12 inline-block",
                inputClassName:"w-full",
                minLength: 2,
                maxLength: 10,
                required: true, 
                readOnly: !isAdmin?true:false,
                helperText: {value: formik.errors.cost},
                error:{value: checkFieldValidation(formik.errors.cost, formik.touched.cost)}, 
                value:{value: formik.values.cost},
                onChange:{value: formik.handleChange},
                onBlur:{value: formik.handleBlur}, 
              },
           
          ],
          className: "w-full",
          order:2
        },
       
    ];


    return (
    <Modal  show={showModal} 
      onClose={onClose}
      title={modalTitle}
      icon={modalDeleteIcon}
      background={modalIconDeleteBackground}
      onSubmit={submitClient}
      children={
        <Container  containerClassName="w-full mt-4" 
                items={modalDeleteItems}>
        </Container>}
          ></Modal> 
    )
}

export default IngredientsComponent