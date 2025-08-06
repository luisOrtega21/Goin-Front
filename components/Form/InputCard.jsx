import { useState } from "react";
import FormControl from '@material-ui/core/FormControl';
import FormHelperText from '@material-ui/core/FormHelperText';
import InputLabel from '@material-ui/core/InputLabel';
import CurrencyInput from 'react-currency-input-field';
import Modal from '../Modals/Modal'
import Container from '../Containers/Container'

const InputCard = (props) => 
{
    const [showModal, setShowModal] = useState(false);

    const handleShowModal = () => {
        setShowModal(true)
    }

    const onClose = () => {
        setShowModal(false)
    }

    //const modalIcon = (<LocalCafeRoundedIcon style={{ color: "white", fontSize: 25 }} ></LocalCafeRoundedIcon>);
    //const modalDeleteIcon = (<WarningIcon style={{ color: "white", fontSize: 25 }}></WarningIcon>);
    const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10";
    const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10";
    const modalClasses = "w-4/5	 h-full";
    const modalItems = [
        {
            name: "cardForm",
            type: "horizontalForm",
            formItems: [
                {
                    name: "cardDescription",
                    type: "description",
                    value: "Completa los campos de la tarjeta",
                    className: "w-full"
                },
                {
                    name: "cardNumber",
                    type: "text",
                    order: 2,
                    labelText: "Número Tarjeta",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName: "mt-4 inline-block w-full h-full pl-5 pr-5",
                    inputClassName: "rounded w-full lg:w-1/2",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: false,
                },
                {
                    name: "cardValue",
                    type: "text",
                    order: 3,
                    labelText: "Valor a Pagar",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName: "mt-4 inline-block w-full h-full pl-5 pr-5",
                    inputClassName: "rounded w-full lg:w-1/2",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: false,
                },
            ]
        }
    ]
    let modalComponent = ( 
        <Modal  show={showModal}
                onClose={onClose}
                children={
                    <Container  containerClassName="w-full mt-4 flex flex-col items-end"
                                items={modalItems}>
                </Container>}>
        </Modal>)


    return (
        <div className={`${props.inputContainerClassName} flex justify-end flex-wrap flex-row items-baseline`}>
            <span onClick={handleShowModal}>Agregar</span>
            <FormControl className={props.controlClasses}>
            <InputLabel
                className="MuiFormLabel-root MuiInputLabel-root MuiInputLabel-formControl MuiInputLabel-animated MuiInputLabel-shrink MuiFormLabel-filled"
                htmlFor={props.labelText}>{props.labelText + (props.required == true ? '*' : '')}</InputLabel>
            <div className={`MuiInputBase-root MuiInput-root MuiInput-underline w-full MuiInputBase-formControl MuiInput-formControl MuiInputBase-adornedStart ${props.error ? 'Mui-error Mui-error': ''}`}>
                <div className="MuiInputAdornment-root MuiInputAdornment-positionStart"></div>
                <CurrencyInput
                    className={props.inputClassName}
                    prefix="$"
                    name={props.name}
                    id={props.name}
                    placeholder={props.placeholder}
                    value={props.value}
                    decimalSeparator="," 
                    groupSeparator="."
                    onBlur={props.onBlur}
                    onValueChange={(value) => props.onChange(value)}
                />
                <p className="MuiFormHelperText-root MuiFormHelperText-filled Mui-focused"></p>
            </div>
            <FormHelperText>{props.error ? props.helperText : null}</FormHelperText>
            </FormControl>
            {modalComponent}
        </div>
    )
}

export default InputCard