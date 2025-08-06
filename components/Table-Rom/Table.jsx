import NewOrder from "./orders/NewOrder"
import IconEmojiPeople from '@material-ui/icons/EmojiPeople'
import IconWarning from '@material-ui/icons/Warning'
import IconPeople from '@material-ui/icons/People'
import IconContactPhone from '@material-ui/icons/ContactPhone'
import IconDelete from '@material-ui/icons/Delete'
import CachedIcon from '@mui/icons-material/Cached';
import useTables from "../../repositories/useTables"
import React,{useState,useEffect} from 'react';
import { BASE_URL_PRODUCTS_SERVICE, BASE_URL_ORDERS_SERVICE } from "../../config/variables"
import currencyFormatter from "../../utils/formats/currencies/col"
import {useCookie} from '../../hooks/useStorage';
import { useLongPress } from "use-long-press";
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import TranslateOrder from "./orders/TranslateOrder"

const Table = ({ table, updateTables, virtualRoom, refetchFlats,flatSelected}) => {
    const [token] = useCookie({key: 'goin-token'})
    const [selectedProducts,setSelectedProducts] = useState([])
    const { updateStateTable, loadingUpdateStateTable, deleteTable, loadingDeleteTable ,flats,flatTables} = useTables()
    const { number, state, id, flatId,order } = table
    const [orders, setOrders] = useState([]);
    const [showOrder, setShowOrder] = useState(false);
    const [showTranslate, setShowTranslate] = useState(false);
    const [totalOrder, setTotalOrder] = useState(null)
    const [active, setActive] = useState(true);

    const refetchOrders = () => {
        setActive(false);
        refetchFlats;
    }

    const resetShowOrder = () => {
        setShowOrder(false);
        refetchFlats;
    }

    useEffect(() => {
        setTotalOrder(table?.order? table.order.total : 0);
    }, [table])
    
    const properties = {
        "Busy": "border border-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-200",
        "Free": "border border-green-500 hover:bg-green-50 dark:hover:bg-green-200",
        "Reserved": "border border-blue-goin hover:bg-blue-50 dark:hover:bg-blue-200",
        "OutOfService": "border border-purple-goin hover:bg-purple-50 dark:hover:bg-purple-200"
    }

    const colors = {
        "Busy": "text-yellow-500",
        "Free": "text-green-500",
        "Reserved": "text-blue-goin",
        "OutOfService": "text-purple-goin"
    }

    const propertiesSelected = properties[state] || "border-yellow-500"
    const disabled = "pointer-events-none opacity-50"
    const color = colors[state]
    const modalComponent = (<>
        <NewOrder
            updateTables={updateTables}
            showOrder={showOrder}
            name={number}
            handleChangeStatusLongPress={handleChangeStatusLongPress}
            setSelectedProducts={setSelectedProducts}
            selectedProducts={selectedProducts}
            table={table}
            setTotalOrder={setTotalOrder}
            order={order}
            refetchOrders={refetchOrders}
            resetShowOrder={resetShowOrder}
        >
        </NewOrder>
    </>)
     const modalTranslateComponent = (<>
      <TranslateOrder showTranslate={showTranslate} flats={flats} flatSelected={flatSelected} setShowTranslate={setShowTranslate}  table={table}  ></TranslateOrder>
    </>)

    const handleChangeStatus = async () => {  
    
        if (updateTables) return;
        const { state } = table
        if(order !== null && order !==undefined){
            return
        }else{
            let newStatus = state === "Busy" ? "Free" : "Busy"
            if (state === "Reserved" || state === "OutOfService") {
                newStatus = "Free"
            }
            await updateStateTable({ flatId, tableId: id, state: newStatus })
        }   
    }
    const bindChangeTableStatus=useLongPress(handleChangeStatus)

    const handleChangeStatusLongPress = async (e) => {
        
        if (updateTables) return
        const { state } = table
        let newStatus;
        if (state === "Busy") return;
        if (state === "Free") newStatus = "Reserved"
        if (state === "Reserved") newStatus = "OutOfService"
        if (state === "OutOfService") newStatus = "Free"
        await updateStateTable({ flatId, tableId: id, state: newStatus })
    }
    const handleTranslateTable = async () => {
    
        setShowTranslate(true)
       
    }
    const RenderIcon = ({state}) => {
    
        switch (state) {
            case "Busy":
                return <IconPeople
                    {...bindChangeTableStatus}
                    className={ active ? `${color}` : `${color} ${disabled}` }
                    fontSize="large"
                />
            case "Free":
                return <IconEmojiPeople  {...bindChangeTableStatus} className={`${color}`} fontSize="large" />
            case "Reserved":
                return <IconContactPhone  {...bindChangeTableStatus} className={color} fontSize="large" />
            case "OutOfService":
                return <IconWarning  {...bindChangeTableStatus} className={color} fontSize="large" />
        }
    }

    const handleDeleteTable = async () => {
      
        await deleteTable({ flatId, tableId: id })
    }
    const handleDeleteTableLongPress = useLongPress(handleDeleteTable);
    const handleOrder = () => {
        if(state === "Busy" && !showOrder){
            setShowOrder(true);
        }
    }
    const bind = useLongPress(handleChangeStatusLongPress);
    const handleTranslate = useLongPress(handleTranslateTable);

    return (
        <>
       
        <div onClick={handleOrder} className={`${propertiesSelected} cursor-pointer flex flex-col justify-between px-2 py-1 h-24 w-full md:w-36 rounded-sm`}>
            <div className="flex justify-between">
                <span className={`font-nexa ${updateTables && "animate-pulse"}`  }
                >
                    {number}
                </span>
                {
                     <span className="text-gray-500 text-xs mt-1">{currencyFormatter.format(Number(totalOrder))}</span>
                }
            </div>
            <p className="font-normal text-center">
                <span className="animate-spin">
                   <RenderIcon state={state}></RenderIcon>
                </span>
            </p>
            <div className="flex justify-between">
            <div className=" flex flex-col md:flex-row justify-between items-center gap-y-2">
                {
                    loadingUpdateStateTable || loadingDeleteTable ?
                        <p className="text-xs text-gray-900">cargando...</p> : <p className="text-xs text-transparent ">car</p>
                }
                {
                    updateTables && !virtualRoom && state !== "Busy" && state !== "Reserved" ? <IconDelete
                       {...handleDeleteTableLongPress}
                        className=" text-red-500 rounded-full px-1 hover:bg-red-600 hover:text-white"
                    /> : null
                }
            </div>
           {state==='Busy' && order ?<ExitToAppIcon fontSize="small"  className={color} {...handleTranslate}></ExitToAppIcon>:null}
           <CachedIcon
                    
                    className={color}
                    fontSize="small"
                    {...bind}
                />
                
            </div>
           
        </div>
        
            {showOrder ? modalComponent : showTranslate?modalTranslateComponent:null}
        
        </>
    )
}

export default Table