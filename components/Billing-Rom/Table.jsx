import NewOrder from '../Billing-Rom/orders/NewOrder'
import IconEmojiPeople from '@material-ui/icons/EmojiPeople'
import IconWarning from '@material-ui/icons/Warning'
import IconPeople from '@material-ui/icons/People'
import IconContactPhone from '@material-ui/icons/ContactPhone'
import IconDelete from '@material-ui/icons/Delete'
import useTables from "../../repositories/useTables"
import React,{useState} from 'react';


const Table = ({ table, updateTables, virtualRoom }) => {
    const [selectedProducts,setSelectedProducts]=useState([])
    const { updateStateTable, loadingUpdateStateTable, deleteTable, loadingDeleteTable } = useTables()
    
    const { number, state, id, flatId } = table
    const [totalOrder, setTotalOrder] = useState(null)

    const properties = {
        "Busy": "border border-yellow-500 hover:bg-yellow-50",
        "Free": "border border-green-500 hover:bg-green-50",
        "Reserved": "border border-blue-goin hover:bg-blue-50",
        "OutOfService": "border border-purple-goin hover:bg-purple-50"
    }

    const colors = {
        "Busy": "text-yellow-500",
        "Free": "text-green-500",
        "Reserved": "text-blue-goin",
        "OutOfService": "text-purple-goin"
    }

    const propertiesSelected = properties[state] || "border-yellow-500"
    const color = colors[state]
    const showOrder = state === "Busy"


    const handleChangeStatus = async (e) => {
       
        e.preventDefault();
        e.stopPropagation();
        if (updateTables) return;

        const { state } = table
       
        let newStatus = state === "Busy" ? "Free" : "Busy"

        if (state === "Reserved" || state === "OutOfService") {
            newStatus = "Free"
        }
       
        await updateStateTable({ flatId, tableId: id, state: newStatus })
    }

    const handleChangeStatusLongPress = async () => {
        if (updateTables) return

        const { state } = table
        let newStatus;

        if (state === "Busy") return;

        if (state === "Free") newStatus = "Reserved"
        if (state === "Reserved") newStatus = "OutOfService"
        if (state === "OutOfService") newStatus = "Free"

        await updateStateTable({ flatId, tableId: id, state: newStatus })
    }

    const renderIcon = (state) => {
        switch (state) {
            case "Busy":
                return <IconPeople
                    onClick={handleChangeStatus}
                    className={color}
                    fontSize="large"
                />
            case "Free":
                return <IconEmojiPeople onClick={handleChangeStatus} className={`${color}`} fontSize="large" />
            case "Reserved":
                return <IconContactPhone onClick={handleChangeStatus} className={color} fontSize="large" />
            case "OutOfService":
                return <IconWarning onClick={handleChangeStatus} className={color} fontSize="large" />
        }
    }

    const handleDeleteTable = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        await deleteTable({ flatId, tableId: id })
    }

    return (
        <NewOrder
            updateTables={updateTables}
            showOrder={showOrder}
            name={number}
            handleChangeStatusLongPress={handleChangeStatusLongPress}
            className={`${propertiesSelected} cursor-pointer flex flex-col justify-between px-2 py-1 h-24 w-full md:w-36 rounded-sm`}
            setSelectedProducts={setSelectedProducts}
            selectedProducts={selectedProducts}
            table={table}
            setTotalOrder={setTotalOrder}
        >
            <div className="flex justify-between">
                <span className={`font-nexa ${updateTables && "animate-pulse"}`}>
                    {number}
                </span>
                {
                    totalOrder && <span className="text-gray-500 text-xs mt-1">${totalOrder}</span>
                }
            </div>
            <p className="font-normal text-center">
                <span className="animate-spin">
                    {renderIcon(state)}
                </span>
            </p>
            <div className="relative flex flex-col md:flex-row justify-between items-center gap-y-2">
                {
                    loadingUpdateStateTable || loadingDeleteTable ?
                        <p className="absolute -top-4 text-xs text-gray-900">cargando...</p> : null
                }
                {
                    updateTables && !virtualRoom && state !== "Busy" && state !== "Reserved" ? <IconDelete
                        onClick={handleDeleteTable}
                        className="text-red-500 rounded-full px-1 hover:bg-red-600 hover:text-white"
                    /> : null
                }
            </div>
        </NewOrder>
    )
}

export default Table
