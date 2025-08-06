import React from 'react';
import IconEmojiPeople from '@material-ui/icons/EmojiPeople'
import IconWarning from '@material-ui/icons/Warning'
import IconPeople from '@material-ui/icons/People'
import IconContactPhone from '@material-ui/icons/ContactPhone'
import IconDelete from '@material-ui/icons/Delete'

const CustomTable = ({ table, handleShowBillingForm }) => {
  const { number, state, id, flatId } = table

  const properties = {
    "Busy": "border border-yellow-500 hover:bg-yellow-50  dark:hover:bg-yellow-200",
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
    const color = colors[state]
    const showOrder = state === "Busy"
    const handleChangeStatus = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      //if (updateTables) return;
      const { state } = table
      let newStatus = state === "Busy" ? "Free" : "Busy"
      if (state === "Reserved" || state === "OutOfService") {
          newStatus = "Free"
      }
      //await updateStateTable({ flatId, tableId: id, state: newStatus })
  }

  const handleChangeStatusLongPress = async () => {
    //if (updateTables) return
    const { state } = table
    let newStatus;
    if (state === "Busy") return;
    if (state === "Free") newStatus = "Reserved"
    if (state === "Reserved") newStatus = "OutOfService"
    if (state === "OutOfService") newStatus = "Free"

    //await updateStateTable({ flatId, tableId: id, state: newStatus })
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

  return (
    <div className="border" onClick={handleShowBillingForm}>
        <div className="flex justify-between">
          <span className={`font-nexa ${"animate-pulse"}`}>
            {number}
          </span>
            {
              <span className="text-gray-500 text-xs mt-1">${}</span>
            }
        </div>
        <p className="font-normal text-center">
          
        </p>
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-y-2">
          {
          }
          {
          }
        </div>
    </div> 
  )
}

export default CustomTable