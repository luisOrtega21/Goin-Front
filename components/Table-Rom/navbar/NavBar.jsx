import { useRouter } from "next/dist/client/router"
import useUser from "../../../hooks/useUser"
import useTables from "../../../repositories/useTables"
import { alertService } from "../../../service/AlertService"
import DeleteFlat from "./DeleteFlat"
import NewStructure from "./NewStructure"
import NewTable from "./NewTable"

const NavBar = ({ flats, virtualRoom, setVirtualRoom,
    updateTables, setUpdateTables, flatSelected,
    setFlatSelected, loadingNewFlatAndTables, newFlatAndTables,movedTables, refetch,previousToMove
}) => {
    const { isAdmin,isCashier,isWaiter } = useUser()
    const { pathname } = useRouter()
    const {updateTable}=useTables()

    const handleChangeFlat = (e) => {
        const currentFlat = e.target.value;
        const flat = flats.filter(flat => flat.id === currentFlat)[0]
        window.localStorage.setItem("goin-flat-selected", flat.id)
        setFlatSelected(flat)
    }

    const handleRemoveVirtualRoom = () => {
        setVirtualRoom(null)
        setUpdateTables(false)
        if (flats.length > 0) {
            setFlatSelected(flatSelected)
        }
    }

    const handleSaveTableLayout = async () => {
        try {
            await newFlatAndTables(virtualRoom)
            setVirtualRoom(null)
            setFlatSelected(flatSelected)
            setUpdateTables(false)
        } catch (error) {
            alertService.error("El piso que trata de Ingresar ya existe")
            //setVirtualRoom(null)
            setFlatSelected(flatSelected)
            setUpdateTables(false)
        }
    }
const handleSaveChanges= async ()=>{
    try {
      await movedTables.map((table)=>  updateTable(table))
      setVirtualRoom(null)
      setFlatSelected(flatSelected)
      setUpdateTables(false)
    } catch (error) {
        alertService.error("El piso que trata de Ingresar ya existe")
       
    }
}
const handleCancelChanges=()=>{
    setVirtualRoom(null)
        setUpdateTables(false)
      
       setFlatSelected(flatSelected)
       window.location.reload()
}
    return (
        <div className="grid grid-cols-2 md:flex md:grid-cols-none justify-start items-center gap-x-2 my-3 font-nexa px-4">
            <div className="flex flex-col md:flex-row gap-y-2 gap-x-2">
                {
                    (isAdmin || isCashier || isWaiter) && pathname !== "/orders" && !updateTables   && <NewStructure setVirtualRoom={setVirtualRoom} setUpdateTables={setUpdateTables} />
                }
                {
                    !virtualRoom && !updateTables && <select
                        value={flatSelected.id}
                        onChange={handleChangeFlat}
                        className="border focus:outline-none px-4 py-1 rounded-md cursor-pointer dark:bg-gray-900"
                    >
                        {
                            flats?.map((flat) => {
                                return <option key={flat.id} value={flat.id}>Piso {flat.number}</option>
                            })
                        }
                    </select>
                }
            </div>
            {
                (isAdmin || isCashier || isWaiter)  && pathname !== "/orders" ?
                    virtualRoom ?
                        <div className="flex flex-col md:flex-row gap-y-2 gap-x-2">
                            <button
                                className="border border-blue-goin px-2 py-1 rounded-md bg-blue-goin text-white"
                                onClick={handleSaveTableLayout}
                            >
                                {loadingNewFlatAndTables ? "Guardando..." : "Guardar nuevo Salon"}
                            </button>
                            <button
                                className="border border-purple-goin px-2 py-1 rounded-md bg-purple-goin text-white"
                                onClick={handleRemoveVirtualRoom}
                            >
                                Descartar
                            </button>

                        </div>
                        : updateTables ?
                            <div className="col-span-2 flex flex-col justify-center gap-y-2 gap-x-2 md:flex-row">
                                <button
                                    className="border border-green-600 text-green-500 hover:bg-green-500 hover:text-white px-2 py-1 rounded-md"
                                    onClick={() => handleSaveChanges()}
                                >Guardar Cambios</button>
                                   <button
                                    className="rounded-md border border-gray-300 shadow-sm px-4 py-1 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none"
                                    onClick={() => handleCancelChanges()}
                                >Cancelar</button>
                                <NewTable flatId={flatSelected.id} tableNumber={flatSelected.tables.length} />
                                <label className="mt-1 ml-4 animate-pulse text-yellow-500">Actualizando Piso {flatSelected.number}</label>
                            </div>
                            :
                            <div className="flex flex-col justify-center gap-y-2 md:flex-row">
                                <button
                                    className="border py-1 md:mr-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-white px-2 rounded-md"
                                    onClick={() => setUpdateTables(true)}
                                >Actualizar Mesas
                                </button>
                                <DeleteFlat number={flatSelected.number} flatIds={flatSelected.id} flatTables={flatSelected.tables} />
                            </div> : null
            }
        </div>
    )
}

export default NavBar
