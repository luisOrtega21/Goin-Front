import React, { useEffect, useState } from "react";
import backArrow from "/public/images/caret-left-solid.svg";
import nextArrow from "/public/images/caret-right-solid.svg";
import LocalCafeRoundedIcon from '@material-ui/icons/LocalCafeRounded';
import WarningIcon from '@material-ui/icons/Warning';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import EditIcon from '@material-ui/icons/Edit';
import { getValidDateFormatWithHours } from "../../utils/commonFunctions";
import LaunchIcon from '@mui/icons-material/Launch';
import currencyFormatter from "../../utils/formats/currencies/col";

const MobileSlider = (props) => {

  useEffect(() => {}, [props.items]);
  const [change, setChange] = useState(0);
  const [itemsFromSearch, setItemsFromSearch] = useState([]);
  const [propertyItem,setPropertyItem]=useState([])
  const handleNext = () => {
    setChange(change + 1);
  };
  const handleBack = () => {
    setChange(change - 1);
  };
  const handleChange = (e) => {
    const filteredItems = props?.items.filter(
      (item) =>
        item.name
          ?.toUpperCase()
          .replace(/\s/g, "")
          .includes(e.target.value.toUpperCase().replace(/\s/g, "")) ||
        item.firstName
          ?.toUpperCase()
          .replace(/\s/g, "")
          .includes(e.target.value.toUpperCase().replace(/\s/g, "")) ||
        item.lastName
          ?.toUpperCase()
          .replace(/\s/g, "")
          .includes(e.target.value.toUpperCase().replace(/\s/g, ""))
          ||
        item.nameCompany
          ?.toUpperCase()
          .replace(/\s/g, "")
          .includes(e.target.value.toUpperCase().replace(/\s/g, ""))
    );

    setItemsFromSearch(filteredItems);
  };
  const showItem = (item) => {
    if (item) {
      const search = props.items.indexOf(item);
      setChange(search);
      setItemsFromSearch([]);
    }
  };
 
  const getName = (currentName, currentValue) => {

    if (currentName === "name") {
      return "Nombre";
    }
    if (currentName === "firstName") {
      return "Nombres";
    }
    if (currentName === "lastName") {
      return "Apellidos";
    }
    if (currentName === "documentNumber") {
      return "Identificación";
    }
    if (currentName === "birthDate") {
      return "Fecha Nacimiento";
    }
    if (currentName === "phoneNumber") {
      return "Celular";
    }
    if (currentName === "address") {
      return "Dirección";
    }
    if (currentName === "category") {
      return "Categoría";
    }
    if (currentName === "cost") {
      return "Precio";
    }
    if (currentName === "presentation") {
      return "Medida";
    }
    if (currentName === "description") {
      return "Descripción";
    }
    if (currentName === "salePrice") {
      return "Precio";
    }
    if (currentName === "nameCompany") {
      return "Compañía";
    }
    if (currentName === "nit") {
      return "Nit";
    }
    if (currentName === "rut") {
      return "Rut";
    }
    if (currentName === "productOrService") {
      return "Servicio";
    }
    if (currentName === "chamberOfCommerce") {
      return "Cámara de Comercio";
    }
    if (currentName === "initialDate") {
      return "Desde";
    }
    if (currentName === "endDate") {
      return "Hasta";
    }
    if (currentName === "number") {
      return "Número";
    }
    if (currentName === "image") {
      return null
    }
    if (currentName === "id") {
      return null;
    }
    if (currentName === "documentType") {
      return null;
    }
    if (currentName === "neighborhood") {
      return null;
    }
    if (currentName === "email") {
      return null;
    }
    if (currentName === "productType") {
      return "Categoría";
    }
    if (currentName === "employee") {
      return 'Empleado'
    }
    if (currentName === "start") {
      return 'Hora inicio'
    }
    if (currentName === "end") {
      return 'Hora fin'
    }
    if (currentName === "totalShift") {
      return 'Total turno'
    }
    if (currentName === "totalSales") {
      return 'Total dia'
    }
    if (currentName === "totalCash") {
      return 'Efectivo'
    }
    if (currentName === "totalVaucher") {
      return 'Voucher'
    }
    if (currentName === "difference") {
      return 'Diferencia'
    }
    if (currentName === "paymentStatus") {
      return 'Estado'
    }
    if (currentName === "total") {
      return 'Total'
    }
    
    if (currentName === "date") {
      return 'Fecha'
    }
    if (currentName === "quantity" && currentValue === undefined) {
      return null;
    }
    if (currentName === "quantity" && currentValue !== undefined) {
      return "Cantidad";
    }
    if (currentName === "status" ) {
      return "Estado";
    }
    
    if (currentName === "client" ) {
      return "Cliente";
    }
    if (currentName === "isActive" || currentName==="activeState" ) {
      return "Estado";
    }
    if (
      currentName === "productIngredients" ||
      "minimumProfitMargin" ||
      "discount"
    ) {
      return null;
    }

    return currentName;
  };
  const getValue = (value, name) => {
 
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean" ) {
      if (name === "cost" || name === "salePrice" || name === "totalShift" || name === "totalSales" || name === "totalCash" || name === "totalVaucher" || name === "difference" || name === "total") {
        return `${currencyFormatter.format(value)}`;
      }
      if (name === "quantity") {
        return currencyFormatter.format(value);
      }
      if (name === "initialDate" ) {
        return getValidDateFormatWithHours(value)
      }
      if (name === "endDate") {
        return getValidDateFormatWithHours(value)
      }
      if(name==='start' || name==='end' || name==='date'){
        const valueFormatted = new Date(value);
        return new Intl.DateTimeFormat('es-CO',{ timeStyle: "medium",
        dateStyle: "short"}).format(valueFormatted);
      }
     
      if (name === "paymentStatus") {
        if(value==='PaidOut'){
          return 'Pagado'
        }else{
          return 'A pagar'
        }
      }
      if (name === "status") {
        if(value===200){
          return 'Funcionando'
        }else{
          return 'Error'
        }
      }
      if (name==="isActive" && value===true || name==="activeState" && value===true) {
        return 'Activo'
      }
      if (name==="isActive" && value===false || name==="activeState" && value===false) {
        return 'Inactivo'
      }
      if (name === "birthDate") {
        const valueFormatted = new Date(value);
        return new Intl.DateTimeFormat("es-CO").format(valueFormatted);
      } else {
        return value;
      }
    } else if (Array.isArray(value)) {
      return value.map((item) => {
        item + "\n";
      });
    } else if (typeof value === "object") {
      
      return value?.name || capitalize(value?.firstName) + ' ' + capitalize(value?.lastName) ;
    }

    return null;
  };

  const capitalize = (string) => {
    return string?.charAt(0).toUpperCase() + string?.slice(1).toLowerCase();
  };

  const lastElementId = props.items[props.items.length - 1]?.id;
  const firstElementId = props.items[0]?.id;
  let properties;

  const filtered = Object.entries(
    props.items[change] !== undefined ? props.items[change] : {}
  );
  filtered.shift();

  let classNameType;
  let classNameType2;

  return (
    <>
      {" "}
      <div className="flex flex-row items-center  justify-center md:hidden">
        {props.items[change]?.id === firstElementId ? (
          <div className="w-3.5"></div>
        ) : (
          <button onClick={handleBack} className="w-3.5">
            <img src={backArrow.src}></img>
          </button>
        )}
        <div className="flex flex-col items-center justify-center  content-center text-center w-9/12 h-auto m-4   rounded ">
          <div className="dropdown w-full md:hidden">
            <div id="myDropdown" className="dropdown-content w-full">
              <input
                type="text"
                id="myInput"
                className="w-full"
                placeholder="Buscar..."
                onChange={handleChange}
                onClick={(e) => (e.target.value = "")}
              ></input>
              {itemsFromSearch.map((item) => {
                return (
                  <div
                    key={item.id}
                    onClick={() => showItem(item)}
                    className="flex justify-center"
                  >
                    <p>{item?.firstName || item?.name || item?.nameCompany}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center  content-center text-center w-full h-auto m-4 border  rounded ">
            
            {filtered.length>0?filtered.map((property, index) => {
              
              property[0] === "name" || property[0] === "firstName" 
                ? (classNameType =
                    "w-full  flex flex-col justify-around bg-blue-goin text-white")
                : (classNameType =
                    "w-full  flex flex-col justify-around b-2 text-black ");
              property[0] === "documentType" ||
              property[0] === "neighborhood" ||
              property[0] === "email" ||
              property[0] === "discount" ||
              property[0] === "minimumProfitMargin" ||
              property[0] === "productIngredients" ||
              property[0] === "providerContacts"||
              property[0] === "image"||
              property[0] === "days"||
              property[0] === "arching"||
              property[0] === "archingId"||
              property[0] === "discountType"||
              property[0] === "invoiceTotal"||
              property[0] === "productIVA"||
              property[0] === "invoiceSubTotal"||
              property[0] === "orderIds"||
              property[0] === "clientId"||
              property[0] === "paymentMediums"||
              property[0] === "code"||
              property[0] === "employeeId"||
              property[1] === undefined ||
              property[1] === null
                ? (classNameType2 = "hidden")
                : (classNameType2 =
                    " border-b border-t w-full  bg-white text-gray-600 text-sm p-1	");
              return (
                <ul className={classNameType} key={index}>
                  {getName(property[0], property[1])}
                  <li className={classNameType2}>
                    {getValue(property[1], property[0])}
                  </li>
                </ul>
              );
            }):<p className="border w-full p-2">Sin resultados.</p>}
            {props.showContacts?
            <ul className="flex flex-col items-center border-b border-t w-full  bg-white  p-1">Contacto
           <LaunchIcon onClick= {() => props.showContacts(props.items[change])}></LaunchIcon>
            </ul>:null}
            {props.items.length>0 && props.handleDelete || props.items.length>0 && props.handleEdit ?<ul>Acciones
            <div className="d-flex justify-content-between align-items-center" >
                  <EditIcon className={"text-green-800 mr-4"}  onClick= {() => props.handleEdit(props.items[change])}/>
                 <DeleteOutlineOutlinedIcon  className={"text-red-400"} onClick={() => props.handleDelete(props.items[change])} />
               </div>
            </ul>:null}
            
          </div>
        </div>

        {props.items[change]?.id === lastElementId ? (
          <div className="w-3.5"></div>
        ) : (
          <button onClick={handleNext} className="w-3.5">
            <img src={nextArrow.src}></img>
          </button>
        )}
      </div>
    </>
  );
};
export default MobileSlider;
