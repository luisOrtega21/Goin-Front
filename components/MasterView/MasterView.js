import React, { useState, useEffect } from "react";
import MasterViewTitle from "./MasterViewTitle";
import AddCircleOutlineIcon from "@material-ui/icons/AddCircleOutline";
import CustomDataGrid from "../DataGrid/DataGrid";
import MobileSlider from "../MobileSlider/MobileSlider";
import TableForm from "../tableForm/tableForm";
import TableFormRemission from "../TableFormRemission/TableFormRemission";
import RemissionMasterView from "../RemissionMasterView/RemissionMasterView";
import PurchasesMasterView from "../PurchasesMasterView/PurchasesMasterView";
import CircularProgress from '@mui/material/CircularProgress';

export default function MasterView(props) {  



  const [items, setItems] = useState([]);
  
  useEffect(() => {
    //setTimeout(() => setItems(props.items), 0);
     setItems(props.items);
  }, [props]);

  const handleChange = (e) => {
    setShowPerPage(e.target.value);
  };

  const getPropertiesToFilter = (items) => {
   
    if(items.length>0){
      let entries = Object.entries(items[0]).filter((prop) => typeof(prop[1]) !== "object"); 
    return entries.map((entry) => entry[0]);
    }else{
      return
    }
    
  }
  
  const handleSearch = (e) => {
   
    const filteredItems = props?.items.filter(
      (item) => (item.name?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, ""))  ||  item.category?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, "")) ||  item.description?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, ""))||  item.firstName?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, "")) ||  item.lastName?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, "")) ||  item.address?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, "")) ||  item.nameCompany?.toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, "")) )
    );
    if (e.target.value === "") {
      setItems(props.items);
    } else 
    {
      let filteredItems = [];
      const propertiesToFilter = getPropertiesToFilter(props.items); 
      
      for(var j = 0; j < props.items.length; j++){
        for(var i = 0; i < propertiesToFilter.length; i++)
        {
         
          if(props.items[j][propertiesToFilter[i]]?.toString().toLowerCase().replace(/ /g, "").includes(e.target.value.toLowerCase().replace(/ /g, ""))){
            filteredItems.push(props.items[j])
          }
        }
      }
      setItems(filteredItems);
    }
  };
  
  return (
    <>
      <div className={`container mx-auto h-full overflow-y-auto  md:${props.className} pt-14 pl-4 pr-4`}>
        <MasterViewTitle
          title={props.title}
          userRole={props.userRole}
          handleAdd={props.handleAdd}
        ></MasterViewTitle>
        <div
          className="relative min-w-full text-right h-10"
          style={{ lineHeight: "5rem" }}
        ></div>
         {props.customFilters ? props.customFilters : null}
        {props.showSearcher?<div className="hidden md:flex flex-row justify-end	 mb-2 font-normal	" onClick={(e) => e.stopPropagation()}>

          <label className="dark:text-gray-300">
            Buscar
            <input
              type="search"
              className="rounded-sm  border border-gray-200 w-36 ml-2 focus:outline-none dark:bg-black dark:border-gray-700"
              onChange={handleSearch}
              onClick={(e) => e.stopPropagation()}
              onFocus={(e) => e.stopPropagation()}
              id='Search'
            ></input>
          </label>
        </div>:null}
       {props.showTableForm? <TableForm items={props.items} refetchData={props.refetchData}></TableForm>:null}
       {props.showTableFormRemission? <TableFormRemission items={props.items}></TableFormRemission>:null}
        {props.showDataGrid?<CustomDataGrid
          rows={items}
          columns={props.headers}
          showMobileSlider={props.showMobileSlider}
          showCustomFooter={props.showCustomFooter}
          checkboxSelection={props.checkboxSelection}
          disableSelectionOnClick={props.disableSelectionOnClick}
          density={props.density}
          autoHeight={props.autoHeight}
          exportItems={props.exportItems}
          totalValue={props.totalValue}
          isLoading={props.isLoading}
        ></CustomDataGrid>:null}
        {props.showRemissionMasterView? <RemissionMasterView rows={items} isLoading={props.isLoading}></RemissionMasterView>:null}
        {props.showPurchasesMasterView? <PurchasesMasterView rows={items} isLoading={props.isLoading}></  PurchasesMasterView>:null}
      
        {props.showMobileSlider?<MobileSlider items={props.items} handleDelete={props.handleDelete} handleEdit={props.handleEdit} showContacts={props.showContacts}></MobileSlider>:null}
      </div>
    </>
  );
}