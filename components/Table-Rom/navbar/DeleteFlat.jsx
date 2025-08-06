import { useState } from 'react'
import Modal from 'react-responsive-modal'
import useMediaQuery from '../../../hooks/useMediaQuery'
import useTables from '../../../repositories/useTables'

const DeleteFlat = ({ number, flatIds ,flatTables}) => {
    
    const { deleteFlat, loadingDeleteFlat } = useTables()
    const [open, setOpen] = useState(false)
    const onOpen = () => { setOpen(true) }
    const onClose = () => { setOpen(false) }
    const isSm = useMediaQuery(' (min-width: 640px)');
    const handleDelete = async () => {
        await deleteFlat({ flatIds })
        window.localStorage.removeItem("goin-flat-selected")
        onClose()
    }
    const hasBusyTables=flatTables?.some((table)=>table.state!=='Free')
   
    return (
        <>
            <button className="rounded-md py-1 px-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white" onClick={onOpen}>Eliminar Piso {number}</button>
            <Modal
                open={open}
                onClose={onClose}
                center
                closeIcon={<></>}
            >
                <div className={isSm?"w-80":'w-60	'}>
                    <h1 className="text-lg">Eliminar piso {number}</h1>
                    <p className="text-sm text-gray-500 my-2 font-thin">
                        {hasBusyTables?'Este piso no puede eliminarse. Contiene mesas reservadas u ocupadas.':'Si eliminas este piso las mesas asociadas a el también serán eliminadas'}
                    </p>
                    {hasBusyTables?<div className="mt-3 col-span-2 flex justify-end gap-x-2">
                        
                        <button 
                       onClick={onClose}
                        className="rounded-md border border-transparent shadow-sm px-3 py-1 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ">
                           Aceptar
                            
                        </button>
                    </div>:<div className="mt-3 col-span-2 flex justify-end gap-x-2">
                        <button
                            onClick={onClose}
                            className="rounded-md border border-gray-300 shadow-sm px-4 py-1 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none">Cancelar</button>
                        <button 
                        onClick={handleDelete}
                        className="rounded-md border border-transparent shadow-sm px-3 py-1 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ">
                            {
                                loadingDeleteFlat ? "Eliminando piso..." : "Aceptar"
                            }
                        </button>
                    </div>}
                </div>
            </Modal>
        </>
    )
}

export default DeleteFlat
