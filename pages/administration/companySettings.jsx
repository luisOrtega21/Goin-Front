import React, { useEffect, useReducer, useState } from "react";
import Head from "next/head";
import LayoutMain from "../../components/layouts/LayoutMain";
import Footer from "../../components/Footer/Footer";
import Container from "../../components/Containers/Container";
import {
  BASE_URL_EMPLOYEES,
  companyName,
  settingsTitle,
} from "../../config/variables";
import { useFormik } from "formik";
import { capitalize, checkFieldValidation } from "../../utils/commonFunctions";
import defaultImage from "../../public/images/defaultImage.jpg";
import ImageHorizontalForm from "../../components/Form/ImageHorizontalForm";
import ImageUploadInput from "../../components/ImageUploadInput/ImageUploadInput";
import InputColorPicker from "../../components/Form/InputColorPicker";
import { useCookie, useCookieStorage, useLocalStorage } from "../../hooks/useStorage";
import { alertService } from "../../service/AlertService";
import { useQuery } from "react-query";
import Modal from "react-responsive-modal";
import EmployeeComponent from "../../components/EmployeeComponent/EmployeeComponent";
import { CircularProgress } from "@material-ui/core";

const initialState = {
  id: "",

  name: "",


  responsibleIva: -1,
  phoneNumber: "",
  address: "",

  colorPickerPrimary: "#fff",
  colorPickerSecondary: "#fff",
  image: "",
  favicon: "",
  themesTypes: -1,
  instagramMedia: "",
  linkedinMedia: "",
  facebookMedia: "",
  employees: [],
  documentNumber: { label: "", id: "" },
  fullName: "",
  fastTable:false,
  delete: false,
  add: true,
  edit: false,
  createEmployee: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "add":
      return initialState;
    case "delete":
      return action.payload;
    case "edit":
      return action.payload;
    case "set":
      return action.payload;
    case "createEmployee":
      return action.payload;
    case "close":
      return initialState;
    default:
      return state;
  }
};

const CompanySettings = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [token] = useCookie({ key: "goin-token" });
  const [compId] = useCookie({ key: "companyId" });
  const [showEmployeesModal, setShowEmployeesModal] = useState(false);
  const [idOptions, setIdOptions] = useState([]);
  const [employeesData, setEmployeesData] = useState([]);
  const [createdClientId, setCreatedClientId] = useState(null);
  const {  setCookie } = useCookieStorage()
  const formik = useFormik({
    initialValues: {
      name: state.name,
      nit: state.nit,
      responsibleIva: state.responsibleIva,
      documentNumber: state.documentNumber,

      phoneNumber: state.phoneNumber,
      address: state.address,
fullName:state.fullName,
      themesTypes: state.themesTypes,
      colorPickerPrimary: state.colorPickerPrimary,
      colorPickerSecondary: state.colorPickerSecondary,
      image: state.image,
      favicon: state.favicon,
      instagramMedia: state.instagramMedia,
      linkedinMedia: state.linkedinMedia,
      facebookMedia: state.facebookMedia,
      employees: [],
      fastTable:state.fastTable
    },
    enableReinitialize: true,
    validate: (values) => {
      const today = new Date();
      const errors = {};
      if (!values.name) {
        errors.name = "Este campo es requerido";
      }

      if (values.responsibleIva < 0) {
        errors.responsibleIva = "Seleccione una opción valida";
      }

      if (!values.documentNumber) {
        errors.documentNumber = "Este campo es requerido";
      }

      if (!values.phoneNumber) {
        errors.phoneNumber = "Este campo es requerido";
      } else if (
        !/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/.test(
          values.phoneNumber
        )
      ) {
        errors.phoneNumber = "Ingrese un número valido";
      }

      if (!values.address) {
        errors.address = "Este campo es requerido";
      }

      return errors;
    },
    onSubmit: (values) => {
      //submitClient();
    },
  });
  const documentTypes = [
    { id: -1, name: "Seleccione una Opción" },
    { id: 0, name: "Si" },
    { id: 1, name: "No" },
  ];
  const themesOptions = [
    { id: -1, name: "Tema 1" },
    { id: 0, name: "Tema 2" },
    { id: 1, name: "Tema 3" },
  ];
  const handleTheme = (e, v) => {
    const selectedTheme = e.target.value;
    formik.setFieldValue("themesTypes", selectedTheme);
  };
  const handleClickColor = (e) => {};
  const handleColor = (e, name) => {
    formik.setFieldValue(name, e.hex);
  };
  const handleAutoComplete = (e, value) => {
    if (value !== null) {
      formik.setFieldValue("documentNumber", value);

      const autoCompleteForm = employeesData.find(
        (client) =>
          client.documentNumber === value?.label ||
          client.documentNumber === value
      );

      formik.setFieldValue("email", autoCompleteForm?.email);
      formik.setFieldValue(
        "fullName",
        capitalize(
          autoCompleteForm?.firstName + " " + autoCompleteForm?.lastName
        )
      );
      return;
    }
    formik.setFieldValue("documentNumber", { id: "", label: "" });
    formik.setFieldValue("email", "");
    formik.setFieldValue("fullName", "");
  };

  const {
    data: company,
    isLoading: loadingCompany,
    error: errorCompany,
    refetch: getcompany,
  } = useQuery("getCompany", async () => {
    const res = await fetch(`${BASE_URL_EMPLOYEES}/api/Company/${compId}`, {
      headers: { Authorization: token },
    });
    return await res.json();
  });

  const {
    data: employees,
    isLoading: loadingEmployees,
    error: errorEmployees,
    refetch: getEmployees,
  } = useQuery("getEmployees", async () => {
    const res = await fetch(`${BASE_URL_EMPLOYEES}/api/Employee`, {
      headers: { Authorization: token },
    });
    return await res.json();
  });

  const handleEdit = (params) => {
   
    const rowValues = params;
//setCookie('companyId',rowValues['id'])
    const payload = {
      id: rowValues["id"],
      name: capitalize(rowValues["name"]),
      responsibleIva: rowValues["responsibleIva"] === true ? "Si" : "No",
      documentNumber:{label:rowValues["employees"]?.length>0? rowValues["employees"][0]?.documentNumber:null},
fullName:rowValues["employees"]?.length>0?capitalize(rowValues["employees"][0]?.firstName + ' ' + rowValues["employees"][0]?.lastName):[],
      nit: rowValues["nit"],
      phoneNumber: rowValues["phoneNumber"],
      address: rowValues["address"],

      themesTypes: rowValues["theme"],
      colorPickerPrimary:
        rowValues["mainColor"] !== null ? rowValues["mainColor"] : "#fff",
      colorPickerSecondary:
        rowValues["secondaryColor"] !== null
          ? rowValues["secondaryColor"]
          : "#fff",
      image: rowValues["logo"],
      favicon: rowValues["favicon"],
      instagramMedia: rowValues["instagramMedia"],
      linkedinMedia: rowValues["linkedinMedia"],
      facebookMedia: rowValues["facebookMedia"],
      employees: [],
      fastTable:rowValues['fastTable'],
      delete: false,
      add: false,
      edit: true,
    };
    //setModalTitle("Editar Ingrediente");
    dispatch({ type: "edit", payload: payload });
    //setShowModal(true);
  };
  useEffect(() => {
    if (company) {
    
      handleEdit(company);
    }
    if (employees) {
      setEmployeesData(() => [...employees]);
      const optionsIdEmployees = employees?.map((option, i) => {
        return { id: i, label: option.documentNumber };
      });
      setIdOptions(optionsIdEmployees);
    }
  }, [company, employees]);

  useEffect(() => {
    if (!showEmployeesModal) {
      const refetchClientsData = async () => {
        const res = await fetch(`${BASE_URL_EMPLOYEES}/api/Employee`, {
          headers: { Authorization: token },
        });

        return await res.json();
      };
      refetchClientsData().then((data) => {
        setEmployeesData(() => [...data]);

        const optionsIdClients = data?.map((option, i) => {
          return { id: i, label: option.documentNumber };
        });
        setIdOptions(() => optionsIdClients);
        if (createdClientId !== null) {
          const optionClient = optionsIdClients.find(
            (client) => client.label === createdClientId
          );

          const autoCompleteForm = data?.find(
            (client) => client.documentNumber === createdClientId
          );

          formik.setFieldValue("documentNumber", optionClient);
          formik.setFieldValue("email", autoCompleteForm?.email);
          formik.setFieldValue(
            "fullName",
            capitalize(
              autoCompleteForm?.firstName + " " + autoCompleteForm?.lastName
            )
          );
          return;
        }
      });
    }
  }, [employees, showEmployeesModal, createdClientId]);

  const createCompany = async () => {

    const employee=employeesData.find(employeedata=>employeedata.documentNumber===formik.values.documentNumber?.label)
   
let employees;
if(employee){
  employees=[{id:employee.id,mainContact:true}]
}else{
  employees=[]
}

    let company = {
      id: state.id,
      name: formik.values.name,
      nit: formik.values.nit,
      phoneNumber: formik.values.phoneNumber,
      address: formik.values.address,
      logo: formik.values.image,
      favicon: formik.values.favicon,
      mainColor: formik.values.colorPickerPrimary,
      secondaryColor: formik.values.colorPickerSecondary,
      billBreak: true,
      legalType: "SA",
      responsibleIva: formik.values.responsibleIva === "Si" ? true : false,
      facebookMedia: formik.values.facebookMedia,
      instagramMedia: formik.values.instagramMedia,
      linkedinMedia: formik.values.linkedinMedia,
      theme: formik.values.themesTypes,
      employees: employees,
      fastTable:formik.values.fastTable,
      status: 0,
    };
    try {
      const res = await fetch(`${BASE_URL_EMPLOYEES}/api/Company/${state.id}`, {
        body: JSON.stringify(company),
        headers: {
          accept: "*/*",
          "Content-Type": "application/json-patch+json",
          Authorization: token,
        },
        method: "PUT",
      });

      if (res.status === 201 || res.status === 200 || res.status === 204) {
        alertService.success("Empresa editada correctamente.");
        getcompany();
        setCookie('fastTable',formik.values.fastTable)
      } else {
        res.text().then((text) => {
          alertService.error(text);

          formik.resetForm();
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const resetForm = () => {
    formik.resetForm();
  };
  const createEmployee = () => {
    
    const payload = {
      ...state,
      isAdd: state.isAdd,
      isEdit: state.isEdit,
      isDelete: state.isDelete,
      createEmployee: true,
    };
    dispatch({ type: "createEmployee", payload: payload });
    //setOpen(false);
    setShowEmployeesModal(true);
  };
  let modalComponent;
  if (state.createEmployee) {
    modalComponent = (
      <Modal
        center
        open={showEmployeesModal}
        onClose={() => {
          setShowEmployeesModal(false);
          setCreatedClientId(null);
        }}
        styles={{ modal: { padding: 30, margin: 0 } }}
        classNames={{
          modal: "w-screen font-nexa rounded",
        }}
      >
        <EmployeeComponent
          setShowClientModal={setShowEmployeesModal}
          setCreatedClientId={setCreatedClientId}
          companyId={state.id}
        ></EmployeeComponent>
      </Modal>
    );
  }

  const checkForm=()=>{
 
    if((!formik.values.fullName || formik.values.fullName==='') || (!formik.values.name || formik.values.name==='') || (!formik.values.nit || formik.values.nit===''  ) || (!formik.values.phoneNumber || formik.values.phoneNumber==='' || !/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/.test(formik.values.phoneNumber)) || (!formik.values.responsibleIva || formik.values.responsibleIva==='' || formik.values.responsibleIva.length===0 || formik.values.responsibleIva==="Seleccione una Opción") || (!formik.values.facebookMedia || formik.values.facebookMedia==='') || (!formik.values.instagramMedia || formik.values.instagramMedia==='') || (!formik.values.linkedinMedia || formik.values.linkedinMedia==='')){
        return false
    }else{
     
        return true
    }
}

  return (
    <>
      <Head>
        <title>
          {companyName}-{settingsTitle}
        </title>
      </Head>
      <LayoutMain>
        {loadingCompany?<div className="h-full w-full flex items-center justify-center"><CircularProgress></CircularProgress></div>: <> <div //className=" container mx-auto h-full overflow-y-auto "
          className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10"
        >
          <Container
            items={[
              {
                type: "masterView",
                title: "Ajustes",
                //items:items,
                //headers:headers,
                //pageSize:pageSize,
                //rowsPerPageOptions:rowsPerPageOptions,
                //checkboxSelection:checkboxSelection,
                //disableSelectionOnClick:disableSelectionOnClick,
                //density:density,
                //handleAdd:handleAdd,
                //handleEdit:handleEdit,
                //handleDelete:handleDelete,
                // //isLoading:loading,
                //showMobileSlider:true,
                //showSearcher:false,
                //showDataGrid:true,
              },
            ]}
          />
          <div className="container mx-auto flex flex-col ">
            <div className="flex flex-col items-center  md:flex-row justify-evenly">
              <div className="mt-8 w-52 h-96 flex flex-col items-center">
                <ImageHorizontalForm
                  name="image"
                  type="image"
                  src={
                    formik.values.image ? formik.values.image : defaultImage.src
                  }
                  imgContainer=" flex flex-col justify-center items-center"
                  className="rounded-full  w-52	h-52 object-cover"
                ></ImageHorizontalForm>
                <ImageUploadInput
                  name="Imagen"
                  id="image"
                  type="imageUploadInput"
                  className="mt-5 mb-5  flex flex-col justify-center items-center "
                  formikSetter={formik}
                  btnText="Agregar imagen"
                ></ImageUploadInput>
                {/*<InputColorPicker
                  name="colorPickerPrimary"
                  type="colorPicker"
                  order={5}
                  labelText="Color primario"
                  controlClasses="w-full"
                  labelClassName="inline w-full	"
                  inputContainerClassName="mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full "
                  inputClassName=" rounded w-full "
                  minLength={2}
                  maxLength={10}
                  required={true}
                  readOnly={false}
                  popOver="absolute z-40 shadow-2xl

                    "
                  textClassName="text-center text-gray-500	"
                  cover="fixed inset-0  "
                  helperText={formik.errors.themesTypes}
                  error={checkFieldValidation(
                    formik.errors.themesTypes,
                    formik.touched.themesTypes
                  )}
                  options={themesOptions}
                  color={formik.values.colorPickerPrimary}
                  onClick={(e) => handleClickColor()}
                  onChange={(e) => handleColor(e, "colorPickerPrimary")}
                  onBlur={formik.handleBlur}
                  ></InputColorPicker>*/}
              </div>
              {/*<div className="mt-8 w-52 h-96	 flex flex-col items-center">
                <ImageHorizontalForm
                  name="favicon"
                  type="image"
                  src={
                    formik.values.favicon
                      ? formik.values.favicon
                      : defaultImage.src
                  }
                  imgContainer=" flex flex-col justify-center items-center"
                  className="rounded-full  w-52	h-52 object-cover"
                ></ImageHorizontalForm>
                <ImageUploadInput
                  name="Icono"
                  id="favicon"
                  type="imageUploadInput"
                  className="mt-5 mb-5  flex flex-col justify-center items-center "
                  formikSetter={formik}
                  btnText="Agregar icono"
                  acceptedFiles={[".ico"]}
                ></ImageUploadInput>
                <InputColorPicker
                  name="colorPickerPrimary"
                  type="colorPicker"
                  order={5}
                  labelText="Color secundario"
                  controlClasses="w-full"
                  labelClassName="inline  w-full	"
                  inputContainerClassName="mt-4 inline-block w-full lg:w-1/2 pl-5 pr-5 h-full "
                  inputClassName=" rounded w-full "
                  textClassName="text-center text-gray-500"
                  minLength={2}
                  maxLength={10}
                  required={true}
                  readOnly={false}
                  popOver="absolute  z-40 shadow-2xl

                    "
                  cover="fixed inset-0 "
                  helperText={formik.errors.themesTypes}
                  error={checkFieldValidation(
                    formik.errors.themesTypes,
                    formik.touched.themesTypes
                  )}
                  options={themesOptions}
                  color={formik.values.colorPickerSecondary}
                  onClick={(e) => handleClickColor()}
                  onChange={(e) => handleColor(e, "colorPickerSecondary")}
                  onBlur={formik.handleBlur}
                ></InputColorPicker>
                  </div>*/}
            </div>
          </div>
          <Container
            items={[
              {
                name: "container",

                value: "Guardar",
                className:
                  "container mx-auto h-full overflow-y-auto flex flex-col  md:flex-row justify-between items-center  md:pt-12",
                containerItems: [
                  {
                    type: "paragraph",
                    value: "Empleado principal.",
                    order: 1,
                    className: "mb-5 text-xs md:text-base md:pl-10",
                  },
                  {
                    type: "button",
                    order: 2,
                    value: "Nuevo empleado",
                    className:
                      "bg-loginBtn hover:bg-loginBtnHover rounded h-10 text-white text-xs my-2 font-nexa shadow-lg		 md:text-sm text-center	md:mr-10 md:mb-5 p-2 cursor-pointer",
                    onClick: createEmployee,
                    visible: true,
                  },
                ],
              },
             
              {
                name: "createCategoryForm",
                type: "horizontalForm",
                formClassName: "flex-row flex-wrap justify-center items-center w-full",
               
                formItems: [
                  {
                    name: "fullName",
                    type: "text",
                    order: 2,
                    labelText: "Nombre y apellido",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " rounded w-full ",
                    minLength: 2,
                    maxLength: 30,
                    required: true,
                    readOnly: true,
                    
                    helperText: { value: formik.errors.fullName },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.fullName,
                        formik.touched.fullName
                      ),
                    },
                    value: { value: formik.values.fullName },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  },

                  {
                    name: "documentNumber",
                    type: "inputAutoComplete",
                    order: 1,
                    labelText: "Número de Identificación",
                    labelClassName: "inline w-4/12 mt-2",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: "w-full",
                    controlClasses: "w-full md:w-8/12",
                    inputWidth: "100%",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    options: idOptions,
                    variant: "standard",
                    helperText: { value: formik.errors.documentNumber },

                    error: {
                      value: checkFieldValidation(
                        formik.errors.documentNumber,
                        formik.touched.documentNumber
                      ),
                    },
                    value: formik.values.documentNumber,
                    onChange: (e, value) => handleAutoComplete(e, value),
                    onBlur: formik.handleBlur,
                  },
                ],

                className:
                  "container mx-auto h-full overflow-y-auto  md: pt-5 flex flex-col justify-center items-center ",
                order: 1,
              },
              {
                name: "container",

                value: "Guardar",
                className:
                  "container mx-auto h-full overflow-y-auto flex flex-col  md:flex-row justify-between items-center  md:pt-12",
                containerItems: [
                  {
                    type: "paragraph",
                    value: "Datos de la compañía.",
                    order: 2,
                    className: "mt-5 mb-5 text-xs md:text-base md:pl-10 ",
                  },
                  
                
                ],
              },
              {
                name: "createCategoryForm",
                type: "horizontalForm",
                formClassName: "flex-row flex-wrap justify-center items-center",
                extaItemsFormClassName:
                  "flex-row flex-wrap justify-center items-center",
                formItems: [],
                extraItems: [
                  {
                    name: "name",
                    type: "text",
                    order: 1,
                    labelText: "Nombre de la compañía",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: "rounded w-full ",
                    minLength: 2,
                    maxLength: 30,
                    required: true,
                    readOnly: false,
                    disabled:true,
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
                    name: "nit",
                    type: "number",
                    order: 2,
                    labelText: "Nit",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " w-full ",
                    minLength: 2,
                    maxLength: 30,
                    min: 2,
                    max: 20,
                    required: true,
                    readOnly: false,
                    helperText: { value: formik.errors.nit },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.nit,
                        formik.touched.nit
                      ),
                    },
                    value: { value: formik.values.nit },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  },

                  {
                    name: "address",
                    type: "text",
                    order: 5,
                    labelText: "Dirección",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " w-full ",
                    minLength: 2,
                    maxLength: 30,
                    required: true,
                    readOnly: false,
                    helperText: { value: formik.errors.address },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.address,
                        formik.touched.address
                      ),
                    },
                    value: { value: formik.values.address },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  },

                  {
                    name: "responsibleIva",
                    type: "selectMultiple",
                    order: 5,
                    labelText: "Responsable de IVA",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " rounded w-full ",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: false,
                    helperText: { value: formik.errors.responsibleIva },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.responsibleIva,
                        formik.touched.responsibleIva
                      ),
                    },
                    options: documentTypes,
                    value: formik.values.responsibleIva,
                    onChange: formik.handleChange,
                    onBlur: { value: formik.handleBlur },
                  },

                  {
                    name: "phoneNumber",
                    type: "text",
                    order: 6,
                    labelText: "Número telefónico",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " rounded w-full ",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: false,
                    format: "",
                    helperText: { value: formik.errors.phoneNumber },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.phoneNumber,
                        formik.touched.phoneNumber
                      ),
                    },
                    value: { value: formik.values.phoneNumber },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  },
                  //{
                    //name: "themesTypes",
                    //type: "selectMultiple",
                    //order: 5,
                    //labelText: "Tema",
                    //controlClasses: "w-full",
                    //labelClassName: "inline w-full",
                    //inputContainerClassName:
                      //"mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    //inputClassName: " rounded w-full ",
                    //minLength: 2,
                    //maxLength: 10,
                    //required: true,
                    //readOnly: false,
                    //helperText: { value: formik.errors.themesTypes },
                    //error: {
                      //value: checkFieldValidation(
                        //formik.errors.themesTypes,
                        //formik.touched.themesTypes
                      //),
                    //},
                    //options: themesOptions,
                    //value: formik.values.themesTypes,
                    //onChange: (e, v) => handleTheme(e, v),
                    //onBlur: { value: formik.handleBlur },
                  //},
                  {
                    name: "facebookMedia",
                    type: "text",
                    order: 6,
                    labelText: "Página de Facebook",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " rounded w-full ",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: false,
                    format: "",
                    helperText: { value: formik.errors.facebookMedia },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.facebookMedia,
                        formik.touched.facebookMedia
                      ),
                    },
                    value: { value: formik.values.facebookMedia },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  },
                  {
                    name: "instagramMedia",
                    type: "text",
                    order: 6,
                    labelText: "Usuario de Instagram",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " rounded w-full ",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: false,
                    format: "",
                    helperText: { value: formik.errors.instagramMedia },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.instagramMedia,
                        formik.touched.instagramMedia
                      ),
                    },
                    value: { value: formik.values.instagramMedia },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  },
                  ,
                  {
                    name: "linkedinMedia",
                    type: "text",
                    order: 6,
                    labelText: "Pagina de Linkedin",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " rounded w-full ",
                    minLength: 2,
                    maxLength: 10,
                    required: true,
                    readOnly: false,
                    format: "",
                    helperText: { value: formik.errors.linkedinMedia },
                    error: {
                      value: checkFieldValidation(
                        formik.errors.linkedinMedia,
                        formik.touched.linkedinMedia
                      ),
                    },
                    value: { value: formik.values.linkedinMedia },
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  },
                  {
                    name: "fastTable",
                    type: "checkBox",
                    labelText: "Caja rápida:",
                    controlClasses: "w-full",
                    labelClassName: "inline w-full",
                    inputContainerClassName:
                      "mt-4 inline-block w-full lg:w-1/2 md:pl-5 md:pr-5 h-full ",
                    inputClassName: " rounded w-full ",
                    required: true,
                    readOnly: false,
                    value: formik.values.fastTable,
                    helperText: {value: formik.errors.fastTable},
                    error:{value: checkFieldValidation(formik.errors.fastTable, formik.touched.fastTable)},
                    onChange: { value: formik.handleChange },
                    onBlur: { value: formik.handleBlur },
                  }, 
                  
                ],
                className:
                  "container mx-auto h-full overflow-y-auto  md: pt-5 flex flex-col justify-center items-center ",
                order: 2,
              },
             
              {
                name: "container",

                value: "Guardar",
                className:
                  "container mx-auto h-full overflow-y-auto flex flex-col md: pt-5 md:flex-row justify-evenly items-center md:pl-24 md:pr-24 md:pt-12",
                containerItems: [
                  {
                    type: "button",
                    name: "btn",
                    value: "Cancelar",
                    className:
                      " w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm",
                    onClick: resetForm,
                    visible: true,
                  },
                  {
                    type: "button",
                    name: "btn",
                    value: "Guardar",
                    className:
                    checkForm()?" w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm":"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-400 text-base font-medium text-white hover:bg-green-500 pointer-events-none opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm",
                    onClick: createCompany,
                    visible: true,
                  },
                ],
              },
            ]}
          />
        </div>
        {modalComponent}</>}
      
        <Footer></Footer>
      </LayoutMain>
    </>
  );
};
export default CompanySettings;
