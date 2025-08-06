import Table from "./Table"
import { useState } from "react"
import Draggable from "react-draggable"
import useTables from "../../repositories/useTables"

const Drag = ({ position, table, setFlatSelected, updateTables, virtualRoom, setVirtualRoom ,movedTables,setMovedTables,flatSelected}) => {
    const { flatId, id, number, tableCapacity } = table
    const { loadingUpdateTable, updateTable } = useTables()
    
    const [delta, setDelta] = useState(position)
    const [controllerPosition, setControllerPosition] = useState(position)

    const handleDrag = (e, ui) => {
        const { x, y } = delta
        setDelta({ x: x + ui.deltaX, y: y + ui.deltaY })
        setControllerPosition({ x: x + ui.deltaX, y: y + ui.deltaY })

        if(virtualRoom) {
            return setVirtualRoom((prev) => {
                const index = prev.tables.findIndex((tab) => tab.number === table.number)
                prev.tables[index].xPosition = x + ui.deltaX
                prev.tables[index].yPosition = y + ui.deltaY
                return prev
            })
        }
        setFlatSelected((prev) => {
            const index = prev.tables.findIndex((tab) => tab.number === table.number)
            prev.tables[index].xPosition = x + ui.deltaX
            prev.tables[index].yPosition = y + ui.deltaY
            return prev
        })
    }

    const handleStart = () => {
        if (!updateTables) return false
    }
    const handleStop = () => {
        const table = {
            flatId,
            tableId: id,
            number,
            xPosition: delta.x,
            yPosition: delta.y,
            tableCapacity,
            moved:true
            
        }
       if(virtualRoom && updateTables){
        updateTable(table)
       }else{
        if(movedTables?.length>0){

            const moveTablesCopy=[...movedTables]
            const index = moveTablesCopy.findIndex((tab) => tab.number === table.number)
            if(index===-1){
                setMovedTables([...movedTables,table])
            }else{
                moveTablesCopy[index].xPosition = delta.x,
                moveTablesCopy[index].yPosition = delta.y
              
            }
            
            }else{
                setMovedTables([...movedTables,table])
            } 
       }
    
        //
    }

    return <>{updateTables?<Draggable
        bounds="parent"
        onDrag={handleDrag}
        onStart={handleStart}
        onStop={handleStop}
        defaultPosition={{ x: delta.x, y: delta.y }}
    >
        <div>
            <Table
                table={table}
                updateTables={updateTables}
                virtualRoom={virtualRoom}
            />
        </div>
    </Draggable>: <Draggable
        bounds="parent"
        onDrag={handleDrag}
        onStart={handleStart}
        onStop={handleStop}
        defaultPosition={{ x: delta.x, y: delta.y }}
    >
        <div>
            <Table
                table={table}
                updateTables={updateTables}
                virtualRoom={virtualRoom}
            />
        </div>
    </Draggable>}</>
}

export default Drag
