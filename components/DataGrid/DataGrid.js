import React,{useEffect, useState} from 'react';

import { DataGrid, GridToolbarContainer, GridToolbarExport, useGridApiRef,esES,GridPagination,GridOverlay, } from '@mui/x-data-grid';
import { CircularProgress } from '@material-ui/core';

export default function CustomDataGrid(props) {

let footer;
  if(props.showCustomFooter===true){
    footer=<div>
      <div className='custom-footer-cn border-b border-t h-8'>
        <div className='flex flex-row justify-center items-center pl-36 '>
          <h1>Total:</h1>
        </div>
      <div className='flex flex-row justify-center items-center border-l'>
        <h1>{props.totalValue}</h1>
      </div> 
    </div>
    <GridPagination labelRowsPerPage={"Registros por página"} ></GridPagination>
  </div>
  }
  else{
  footer = null
  }
  const [pageSize, setPageSize] = useState(10);
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [rowHeight, setRowHeight] = useState(28);

  useEffect(() => {
    setRows(props.rows);
  }, [props.rows]);

  useEffect(() => {
    setColumns(props.columns);
  }, [props.columns]);

  useEffect(() => {
    if (rowHeight === 28) {
      setRowHeight(29);
    }else {
     setRowHeight(28);
    }
  }, [rows]);

  const CustomToolbar = () => {
    if(props.exportItems !== null && props.exportItems !== undefined && props.exportItems !== 'undefined')
    { 
      return (
        <GridToolbarContainer >
          <GridToolbarExport csvOptions={{ fields: props.exportItems,utf8WithBom: true}} localeText={esES} />
        </GridToolbarContainer>
      );
    }
    else {
      const fields=props.columns?.map((field)=>field.field!=='actions' && field.field!=='Acciones' && field.field!=='acciones' && field.field&&'Actions'?field.field:null)
      
      return (
      
        <GridToolbarContainer >
          <GridToolbarExport csvOptions={{ fields: fields,utf8WithBom: true,}} />
        </GridToolbarContainer>
      );
    }
  }

  const validatePropValue = (propName, defaultValue) => {
    return  ( propName !== null &&  
              propName !== undefined &&  
              propName !== 'undefined' ) ? propName : defaultValue;
  }
  const circularLoader=()=>{
    return   <GridOverlay>
    <div >
     <CircularProgress></CircularProgress>
    </div>
  </GridOverlay>
  }

  return (
    <div className={props.showMobileSlider?'hidden md:block w-full h-full dark:bg-gray-800 dark:border-gray-700':'block w-full h-full'}>
     
        <DataGrid 
    
        loading={props.isLoading?props.isLoading:false}
          onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
          rowsPerPageOptions={[5, 10, 20]}
          pageSize={pageSize}
          rows={rows}
          columns={columns}
          localeText={esES.props.MuiDataGrid.localeText}
          className={"w-full dark:text-gray-300"}
          components={{
            NoRowsOverlay: () => (
              <GridOverlay>
    <div >
     <p>Sin resultados.</p>
    </div>
  </GridOverlay>
            ),
            LoadingOverlay: props.isLoading?circularLoader:false,
            Toolbar: props.exportItems === false? null: CustomToolbar,
            Footer:props.showCustomFooter?()=> {
              return footer;
            }:null
            
          }}
          componentsProps={{
            pagination: {labelRowsPerPage:"Registros por página"},
          }}
          
          disableExtendRowFullWidth = {validatePropValue(props.disableExtendRowFullWidth, false)}
          disableSelectionOnClick = {validatePropValue(props.disableSelectionOnClick, true)}
          checkboxSelection = {validatePropValue(props.checkboxSelection, false)}
          hideFooterSelectedRowCount = {validatePropValue(props.hideFooterSelectedRowCount, false)}
          autoHeight = {validatePropValue(props.autoHeight, true)}
          
          density = {validatePropValue(props.density,'standard')} ></DataGrid>
         
      </div>
  );
}