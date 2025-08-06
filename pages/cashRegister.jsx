import React from 'react';
import { useEffect, useState,  useReducer, } from 'react'
import LayoutMain from '../components/layouts/LayoutMain'
import { companyName , cashRegisterTitle} from '../config/variables'
import useBilling from '../repositories/useBilling'
import Head from 'next/head'
import Container from "../components/Containers/Container";
import Modal from '../components/Modals/Modal';
import DeleteOutlineOutlinedIcon from '@material-ui/icons/DeleteOutlineOutlined';
import EditIcon from '@material-ui/icons/Edit';
import currencyFormatter from '../utils/formats/currencies/col';
import { getValidDateFormat,parseCookie } from '../utils/commonFunctions';
import { useRouter } from 'next/router'
import HorizontalForm from '../components/Form/HorizontalForm';
import { useFormik } from 'formik';
import Tooltip from '@material-ui/core/Tooltip';
import MenuItem from '@mui/material/MenuItem';

import WarningIcon from '@material-ui/icons/Warning';
import useCashRegister from '../repositories/useCashRegister';
import { capitalize } from 'lodash';
import useMediaQuery from '../hooks/useMediaQuery';

const date = new Date();
date.setDate(date.getDate() + 1);

const initialState = {
  initialDate: getValidDateFormat(new Date()),
  endDate: getValidDateFormat(date) + ' ' + new Date(new Date().setHours(0,0,0,0)).toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1"), 
  number: 0,
  delete: false,
  add: true,
  edit: false
}

const reducer = (state, action) => {
  switch (action.type) {
    case 'add':
      return initialState;
    case 'delete':
      return action.payload
    case 'update':
      debugger;
      return action.payload
    case 'close':
      return initialState;
    default:
      return state;
  }
}

const CashRegister = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { archings,isLoading, manualGetArchings,deleteArchingMethod } = useCashRegister({initial:state.initialDate, end: state.endDate});
  const [flatSelected, setFlatSelected] = useState({})
  const isSm = useMediaQuery(' (min-width: 640px)');
  const [tableSelected, setTableSelected] = useState([])
  const [virtualRoom, setVirtualRoom] = useState(null)
  const [modalTitle, setModalTitle] = useState('');
  const [showModal, setShowModal] = useState(false);
  const router = useRouter()
  const isMd = useMediaQuery(' (max-width: 1024px)');

const submitClient=async()=>{
  if(state.delete){
    await deleteArchingMethod(state.id,setShowModal).then(()=>searchArchings())
    
  }
}
  const formik = useFormik({
      initialValues: {
        initialDate: state.initialDate,
        endDate: state.endDate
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

  const getFullName = (params) => {
      return `${params.getValue(params.id, 'firstName') || ''} ${
        params.getValue(params.id, 'lastName') || ''
      }`;
  }

  const getPaymentStatus = (params) => {
    if(params.value === "PenditPayment"){
      return "Pendiente de Pago"
    }
    if(params.value === "PaidOut"){
      return "Pagado"
    }
    if(params.value === "Canceled"){
      return "Anulada"
    }
  }

  const getPaymentMethod = (params) => {
    if(params.value === "Cash"){
      return "Efectivo"
    }
    if(params.value === "Debit"){
      return "Debito"
    }
    if(params.value === "Credit"){
      return "Credito"
    }
    if(params.value === "Mixed"){
      return "Mixto"
    }
  }

  const handleDelete = (params) => {
    const rowValues = (params.row)===undefined?params:params.row;
    const payload = {
      id: rowValues['id'],
      number: rowValues['number'],
      initialDate: getValidDateFormat(formik.values.initialDate),  
     endDate:getValidDateFormat(formik.values.endDate),
      delete: true,
      add: false,
      edit: false
    }
    setModalTitle("Anular arqueo");
    dispatch({ type: 'delete', payload: payload })
    setShowModal(true);
  }

  const onClose = () => {
    dispatch({ type: 'close' });
    setShowModal(false);
    formik.resetForm();
  }

  const getTables = (params) => {
   
  }

  const [headers, setHeaders] = useState([
      {
        id: 1,
        field: "employee",
        headerName: "Empleado",
        editable: false,
        sortable:false,
        renderHeader: (params) => <strong>{"Empleado"}</strong>,
        headerAlign: "center",
        renderCell: (params) => {
        
        const fullName= capitalize(params.row.employee?.firstName) +' ' + capitalize(params.row.employee?.lastName)
        return <p>{fullName}</p>
        },
      align: 'center',
        flex:1,
        type:'text'
      },
      {
          field: 'totalDay', headerName: 'Total dia', editable: false,
          renderHeader: (params) => (
            <strong>
              {'Total día'}
            </strong>
          ),
          valueFormatter: (params) => currencyFormatter.format(Number(params.row.totalSales)),
          headerAlign: 'center',
          align: 'center',
          type: 'date',
          sortable:false,
 type:'text',
         // valueFormatter: (params) => {
           // const valueFormatted = new Date(params.value);
            //return new Intl.DateTimeFormat('es-CO').format(valueFormatted);
          //},
          flex:1
        },
      {
        id: 2,
        field: "totalTurn",
        headerName: "Total turno",
        editable: false,
        renderHeader: (params) => <strong>{"Total turno"}</strong>,
        valueFormatter: (params) => currencyFormatter.format(Number(params.row.totalShift)),
        headerAlign: "center",
           
      align: 'center',
        valueGetter: getTables,
        type: "text",
        flex:1
      },
      {
        id: 3,
        field: "cash",
        headerName: "Efectivo",
        editable: false,
        renderHeader: (params) => <strong>{"Efectivo"}</strong>,
        headerAlign: "center",
           
      align: 'center',
        type: "text",
        valueFormatter: (params) => currencyFormatter.format(Number(params.row.totalCash)),
        flex:1
      },
      {
        id: 4,
        field: "card",
        headerName: "Crédito/Débito",
        editable: false,
        renderHeader: (params) => <strong>{"Voucher"}</strong>,
        valueFormatter: (params) => currencyFormatter.format(Number(params.row.totalVaucher)),
        headerAlign: "center",
           
      align: 'center',
        type: "text",
        flex:1
      },
      {
        id: 4,
        field: "difference",
        headerName: "Diferencia",
        editable: false,
        renderHeader: (params) => <strong>{"Diferencia"}</strong>,
        valueFormatter: (params) => currencyFormatter.format(Number(params.row.difference)),
        headerAlign: "center",
           
      align: 'center',
        type: "text",
        flex:1
      },
      {
        id: 4,
        field: "initialHour",
        headerName: "Hora inicio",
        editable: false,
        renderHeader: (params) => <strong>{"Hora inicio"}</strong>,
        valueFormatter: (params) => {
            const valueFormatted = new Date(params.row.start);
            return new Intl.DateTimeFormat('es-CO',{ timeStyle: "medium",
            dateStyle: "short"}).format(valueFormatted);
          },
        headerAlign: "center",
           
      align: 'center',
        type: "number",
        flex:1.5
      }, {
        id: 5,
        field: "endHour",
        headerName: "Hora fin",
        editable: false,
        renderHeader: (params) => <strong>{"Hora fin"}</strong>,
        valueFormatter: (params) => {
          const valueFormatted = new Date(params.row.end);
          return new Intl.DateTimeFormat('es-CO',{ timeStyle: "medium",
          dateStyle: "short"}).format(valueFormatted);
        },
        headerAlign: "center",
           
      align: 'center',
        type: "number",
        flex:1.5
      },
      {
        id: 6,
        field: "actions",
        headerName: "",
        editable: false,
        disableClickEventBubbling: true,
        sortable: false,
        headerClassName: "hideColumn",
        renderHeader: (params) => <strong>{"Acciones"}</strong>,
        headerAlign: "center",
           
      align: 'center',
        disableColumnMenu: true,
        renderCell: (params) => {
          return (
            <div
              className="d-flex align-items-center"
              className={"cursor-pointer"}
            >
                <Tooltip title='Anular' className='flex items-center' arrow>
                  <MenuItem className='flex items-center'  onClick={() => {
                    handleDelete(params); }}>
                    <DeleteOutlineOutlinedIcon className={"text-red-400"}/>
                </MenuItem></Tooltip>
            </div>
          );
        },
        flex:0.8
      },
  ]);

  const disableSelectionOnClick = true;
  const pageSize = 5;
  const rowsPerPageOptions = [2];
  const checkboxSelection = false;
  const density = "standard";
 
  const modalDeleteIcon = <WarningIcon style={{ color: 'white', fontSize: 25 }} ></WarningIcon>
  const modalIconBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-black sm:mx-0 sm:h-10 sm:w-10"
  const modalIconDeleteBackground = "mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-400 sm:mx-0 sm:h-10 sm:w-10"
  const modalContainerClasses = "w-4/5"

  useEffect(() => {
    
    searchArchings();
  }, [])

  const handleAdd = () => {
    router.push("./createCashRegister");
  };

  const checkFieldValidation = (value, touched) => {
    if (touched && value) {
      return true;
    } else {
      return false;
    }
  }

  const handleDateChange = (field, value) => {
    formik.setFieldValue(field, new Date(getValidDateFormat(value)));
  }

  const searchArchings = async () => {

    await manualGetArchings({initial: getValidDateFormat(formik.values.initialDate),  
                            end:getValidDateFormat(formik.values.endDate)})
  }

  const dateFiltersItems = [
    {
      name: "createCategoryForm",
      type: "horizontalForm",
      className:isSm?'w-5/6	 flex flex-row justify-between items-center ':'w-5/6	 flex flex-col justify-center items-center ',
      formClassName:isSm?'flex flex-row justify-around items-center w-full':'flex flex-col justify-center items-center w-full',
      formItems: [
        {
          name: "initialDate",
          type: "date",
          order: 1,
          labelText: "Desde",
          controlClasses: "w-full md:w-4/5  lg:w-1/2",
          labelClassName: "inline w-full",
          inputContainerClassName: "inline-block w-full lg:w-1/3 h-full ",
          inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          format: "dd/MM/yyyy",
          helperText: { value: formik.errors.initialDate },
          error: { value: checkFieldValidation(formik.errors.initialDate, formik.touched.initialDate) },
          value: { value: formik.values.initialDate },
          onChange: { value: (value) => handleDateChange('initialDate', value) },
          onBlur: { value: (value) => handleDateChange('initialDate', value) },
        },
        {
          name: "endDate",
          type: "date",
          order: 2,
          labelText: "Hasta",
          controlClasses: "w-full md:w-4/5  lg:w-1/2",
          labelClassName: "inline w-full",
          inputContainerClassName: "inline-block w-full lg:w-1/3 h-full ",
          inputClassName: "border border-gray-200 rounded w-full lg:w-1/2 ",
          minLength: 2,
          maxLength: 10,
          required: true,
          readOnly: false,
          format: "dd/MM/yyyy",
          minDate: formik.values.initialDate,
          maxDate:date,
          helperText: { value: formik.errors.endDate },
          error: { value: checkFieldValidation(formik.errors.endDate, formik.touched.endDate) },
          value: { value: formik.values.endDate },
          onChange: { value: (value) => handleDateChange('endDate', value) },
          onBlur: { value: (value) => handleDateChange('endDate', value) },
        },     
      ]
    },
    {
      type: "button",
      visible: true,
      value: "Buscar",
      className:"cursor-pointer border rounded p-2 pl-4 pr-4 bg-blue-goin text-white hover:bg-blue-goin-hover",
      onClick: searchArchings
    }
  ]

  let modalComponent;
  const dateFilters = (<Container containerClassName={isSm?" w-full flex flex-row items-center justify-center mb-8":" w-full flex flex-col items-center justify-center mb-8"} items={dateFiltersItems}></Container>)
  const modalDeleteItems = [
    {
      name: "description",
      type: "paragraph",
      value: `¿Estas seguro de anular este arqueo?`,
      order: 1,
    }
  ]

  if (state.delete) {
    modalComponent = <Modal show={showModal}
      onClose={onClose}
      children={
        <Container containerClassName="w-full mt-4"
          items={modalDeleteItems}>
        </Container>}
      title={modalTitle}
      icon={modalDeleteIcon}
      background={modalIconDeleteBackground}
      onSubmit={formik.handleSubmit}
      acceptIsActive={true}></Modal>
  }

  
  return (
      <>
      <Head>
          <title>
              {companyName}-{cashRegisterTitle}
          </title>
      </Head>
      <LayoutMain>
          <div  className="h-full overflow-y-auto pb-12 pl-10 pr-10 md:pl-3 md:pr-3 lg:pl-10 lg:pr-10">
            <Container
              items={[
                  {
                    type: "masterView",
                    title: "Arqueos",
                    items: archings ? ([...archings].sort((a,b)=>new Date(b.end)-new Date(a.end))) : [],
                    headers:isMd?[
                      {
                        id: 1,
                        field: "employee",
                        headerName: "Empleado",
                        editable: false,
                        sortable:false,
                        renderHeader: (params) => <strong>{"Empleado"}</strong>,
                        headerAlign: "center",
                        renderCell: (params) => {
                        
                        const fullName= capitalize(params.row.employee?.firstName) +' ' + capitalize(params.row.employee?.lastName)
                        return <p>{fullName}</p>
                        },
                      align: 'center',
                        flex:1,
                        type:'text'
                      },
                      {
                          field: 'totalDay', headerName: 'Total dia', editable: false,
                          renderHeader: (params) => (
                            <strong>
                              {'Total día'}
                            </strong>
                          ),
                          valueFormatter: (params) => currencyFormatter.format(Number(params.row.totalSales)),
                          headerAlign: 'center',
                          align: 'center',
                          type: 'date',
                          sortable:false,
                 type:'text',
                         // valueFormatter: (params) => {
                           // const valueFormatted = new Date(params.value);
                            //return new Intl.DateTimeFormat('es-CO').format(valueFormatted);
                          //},
                          flex:0.90
                        },
                      {
                        id: 2,
                        field: "totalTurn",
                        headerName: "Total turno",
                        editable: false,
                        renderHeader: (params) => <strong>{"Total turno"}</strong>,
                        valueFormatter: (params) => currencyFormatter.format(Number(params.row.totalShift)),
                        headerAlign: "center",
                           
                      align: 'center',
                        valueGetter: getTables,
                        type: "text",
                        flex:1
                      },
                   
                      {
                        id: 4,
                        field: "difference",
                        headerName: "Diferencia",
                        editable: false,
                        renderHeader: (params) => <strong>{"Diferencia"}</strong>,
                        valueFormatter: (params) => currencyFormatter.format(Number(params.row.difference)),
                        headerAlign: "center",
                           
                      align: 'center',
                        type: "text",
                        flex:1
                      },
                      {
                        id: 4,
                        field: "initialHour",
                        headerName: "Hora inicio",
                        editable: false,
                        renderHeader: (params) => <strong>{"Hora inicio"}</strong>,
                        valueFormatter: (params) => {
                            const valueFormatted = new Date(params.row.start);
                            return new Intl.DateTimeFormat('es-CO',{ timeStyle: "short",
                            dateStyle: "short"}).format(valueFormatted);
                          },
                        headerAlign: "center",
                           sortable:false,
                      align: 'center',
                        type: "number",
                        flex:1
                      }, {
                        id: 5,
                        field: "endHour",
                        headerName: "Hora fin",
                        editable: false,
                        renderHeader: (params) => <strong>{"Hora fin"}</strong>,
                        valueFormatter: (params) => {
                          const valueFormatted = new Date(params.row.end);
                          return new Intl.DateTimeFormat('es-CO',{ timeStyle: "short",
                          dateStyle: "short"}).format(valueFormatted);
                        },
                        headerAlign: "center",
                        sortable: false, 
                      align: 'center',
                        type: "number",
                        flex:1
                      },
                      {
                        id: 6,
                        field: "actions",
                        headerName: "",
                        editable: false,
                        disableClickEventBubbling: true,
                        sortable: false,
                        headerClassName: "hideColumn",
                        renderHeader: (params) => <strong>{"Acciones"}</strong>,
                        headerAlign: "center",
                           
                      align: 'center',
                        disableColumnMenu: true,
                        renderCell: (params) => {
                          return (
                            <div
                              className="d-flex align-items-center"
                              className={"cursor-pointer"}
                            >
                                <Tooltip title='Anular' className='flex items-center' arrow>
                                  <MenuItem className='flex items-center'  onClick={() => {
                                    handleDelete(params); }}>
                                    <DeleteOutlineOutlinedIcon className={"text-red-400"}/>
                                </MenuItem></Tooltip>
                            </div>
                          );
                        },
                        flex:0.72
                      },
                  ]:headers,
                    pageSize: pageSize,
                    className: "pb-0",
                    rowsPerPageOptions: rowsPerPageOptions,
                    checkboxSelection: checkboxSelection,
                    disableSelectionOnClick: disableSelectionOnClick,
                    exportItems: false,
                    isLoading:isLoading,
                    showMobileSlider: true,
                    showSearcher: false,
                    handleAdd: handleAdd,
                    customFilters: dateFilters,
                    density: density,
                    showDataGrid:true,
                  },                    
              ]}
            />
          </div>
          {modalComponent}
      </LayoutMain>
      </>
  )
}
export default CashRegister

