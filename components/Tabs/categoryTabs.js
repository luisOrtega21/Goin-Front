import React, { useState,useEffect } from "react";
import Image from "next/image";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import AddIcon from "@material-ui/icons/Add";
import Fab from "@material-ui/core/Fab";
import Tooltip from "@material-ui/core/Tooltip";
import QuantityButton from "../QuantityButton/QuantityButton";
import incrementImg from "../../public/images/plus-solid.svg";
import decrementImg from "../../public/images/minus-solid.svg";
import IconButton from "@material-ui/core/IconButton";
import DeleteIcon from "@material-ui/icons/Delete";
import _ from "lodash";
import useMediaQuery from '../../hooks/useMediaQuery'
import currencyFormatter from '../../utils/formats/currencies/col'
import CircularProgress from '@mui/material/CircularProgress';
import {sortProductsByAllCategory} from '../../utils/commonFunctions';

import HideImageIcon from '@mui/icons-material/HideImage';


function TabPanel(props) {
  const { children, value, index, ...other } = props;
  const [listIndex, setListIndex] = useState(1);

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scrollable-auto-tabpanel-${index}`}
      aria-labelledby={`scrollable-auto-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box p={1}>
          <div className="flex flex-col">{children}</div>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `scrollable-auto-tab-${index}`,
    "aria-controls": `scrollable-auto-tabpanel-${index}`,
  };
}

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    width: "100%",
    backgroundColor: theme.palette.background.paper,
  },
  fab: {
    margin: theme.spacing(2),
    backgroundColor:'#00AEEF',
    color:'white',
    '&:hover':{
      backgroundColor:'#0580ad'
    },
    cursor:'pointer'
  },
}));

const getCheckedItems = (items) => {
  const itemsChecked = items.filter((item) => item.checked);
  return itemsChecked;
}

export default function ScrollableTabsButtonAuto(props) {
  
  const isSm = useMediaQuery(' (min-width: 640px)');
  const isMd = useMediaQuery(' (max-width: 768px)');
  const [value, setValue] = React.useState(0);
  const [min,setMin]=useState(1)
  const [isChecked, setIsChecked] = useState(
    getCheckedItems(props.items)
  );

  const columns=props.columns.map((column,index)=><h1 key={index}>{column}</h1>)
  const itemsGroup=props?.itemsGroup
  let finalGroup = Object.keys(itemsGroup).map((key) => itemsGroup[key]);
  finalGroup = sortProductsByAllCategory(finalGroup);

  const classes = useStyles();
  const handleChange = (event, newValue) => {
    {props.changeTab?props.changeTab(newValue):setValue(newValue)}
  };

  const handleCheck = (item, e) => {
    e.stopPropagation();
    item.checked = e.target.checked;
    props.handleItemsSelected(item, 1, e);
    setIsChecked([...isChecked, item ]);
  };

  const deleteCheck = (item, e) => {
    e.stopPropagation();
    const filteredItem = isChecked.filter((checkedItem) => {
    return item.id !== checkedItem.id;
  });
    setIsChecked(filteredItem)
    props.handleItemsSelected(item,null,e)
    
  };

  const handleChangeInput = (e, item) => {
    const currentValue = Number(e.target.value);
    props.handleItemsSelected(item, currentValue,e);
  };

  const capitalize = (string) => {  
    return string.charAt(0).toUpperCase()+string.slice(1).toLowerCase()
  };
  let imgStyles
  if((window.location.pathname==='/orders' && isSm) || window.location.pathname==='/administration/promotions'  && isSm || window.location.pathname==='/administration/tables'  && isSm ){
    imgStyles=<HideImageIcon />
  }else{
    imgStyles=null
  }
  

  const listItems = (items) => {
    if(props?.oldOrders){
      const a=props?.oldOrders.map((oldProd)=>{
          const b= items.map((item)=>{
            if(item.id===oldProd.id){
              item.min=oldProd.quantitySelected
            }
          })
    })}
    return (
      <>
    <div className={`border-b-2 pb-2 pt-2 text-white ${props.columnsClassName}`} id='bg-goin'>{columns}</div>
        {items.map((item, index) => {
          let content;
          const filteredItem = isChecked.filter(
            (checkedItem) => item.id === checkedItem.id
          );
          item.checked = filteredItem.length > 0 ? true : false;
          if (!item.checked) {
            content = (
              <div className='add-btn' onClick={(e) => e.stopPropagation()}>
              <Tooltip title="Add" aria-label="add" className="cursor-pointer">
                <Fab size="small" className={classes.fab}>
                  <input
                    type="checkbox"
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    checked={item.checked}
                    className="absolute cursor-pointer w-full h-full opacity-0"
                    onChange={(e) => handleCheck(item, e)}
                  ></input>
                  <AddIcon className="cursor-pointer"></AddIcon>
                </Fab>
              </Tooltip>
              </div>
            );
          } else {
            content = (
              <div className='quantity-btn' onClick={(e) => e.stopPropagation()}>
                <QuantityButton
                  leftImg={decrementImg}
                  rightImg={incrementImg}
                  quantity={item.quantity}
                  handleChangeInput={(e) => handleChangeInput(e, item)}
                  counter={item.quantitySelected}
                  min={item.min}
                ></QuantityButton>
                <IconButton aria-label="delete" className={item.min?'pointer-events-none opacity-50':'cursor-pointer'}   onClick={(e) => deleteCheck(item, e)}>
                  <DeleteIcon
                    className={item.min?'pointer-events-none opacity-50':'cursor-pointer'}
                  
                    key={item.id}
                    id="delete"
                    value={false}
                  />
                </IconButton>
              </div>
            );
          }
          return (
            <div key={index} className={`${props.columnsClassName}  border-b-2 border-gray-300 h-16	`} >
                <p className="text-center font-nexa mx-2 text-xs 	list-width	 md:text-base	">
                {capitalize(item.name)} 
                </p>
                {item.presentation?<p className="text-center font-nexa text-xs list-width		md:text-base	">({capitalize(item.presentation) } <span className='text-gray-500'>*${new Intl.NumberFormat('es-CO').format(item.cost)}</span>)</p>:<p className="text-center font-nexa text-xs list-width md:text-base	"><span className='text-gray-500'>{currencyFormatter.format(Number(item.salePrice))}</span></p>}
                {item.image?<div className={isSm?'portrait ':'hidden'}><Tooltip className='toolTip-font' title={capitalize(item.description?item.description:item.name)} arrow><img src={item.image}  className='rounded-sm img-columns'></img></Tooltip></div>:imgStyles}
              {content}
            </div>
          );
        })}
      </>
    );
  };

  const createList = (items, index) => {
    return (
      <>
        <TabPanel key={items.id} value={props.value?props.value:value} index={index} className="">
          {listItems(items)}
        </TabPanel>
      </>
    );
  };

  return (
    <div className={classes.root} onClick={(e) => e.stopPropagation()}>
      <AppBar position="static" color="default"  >
        <Tabs
          value={props.value?props.value:value}
          onChange={handleChange}
          indicatorColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          aria-label="scrollable auto tabs example"
          className='font-nexa'
        >
          {finalGroup.map((itemsArray, index) => {
            const finalIndex = index + 1;
            return (
              <Tab
                label={itemsArray[0]?.category}
                {...a11yProps(index)}
                key={index}
              />
            );
          })}
        </Tabs>
      </AppBar>
      <div className="h-64 overflow-y-scroll border border-gray-300 rounded-sm">
        {finalGroup.map((itemsArray, index) =>
          createList(itemsArray, index)
        )}
      </div>
    </div>
  );
}