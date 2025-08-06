import { TextField } from '@material-ui/core';
import { useCallback, useEffect, useState } from 'react'
import Modal from 'react-responsive-modal'
import useMediaQuery from '../../../hooks/useMediaQuery';
import useTables from '../../../repositories/useTables';
import { alertService } from '../../../service/AlertService';
import InputNumber from '../InputNumber';

const NewStructure = ({ setVirtualRoom, setUpdateTables }) => {
    const { flats,refetch } = useTables()
    const [open, setOpen] = useState(false);
    const [totalTables, setTotalTables] = useState(4)
    const onOpenModal = () => setOpen(true);
    const onCloseModal = () => { setOpen(false); setError(null) ; refetch() };
    const [error, setError] = useState(null)
    const isSm = useMediaQuery(' (min-width: 640px)');
    const [previewTables, setPreviewTables] = useState([])
    const [flat, setFlat] = useState(1)
    const [tableCapacity, setTableCapacity] = useState(4)

    const handleCreateVirtualRoom = useCallback(async () => {
        let tables = []

        for (let i = 0; i < totalTables; i++) {
            tables.push({ number: `${i + 1}`, tableCapacity, xPosition: 0, yPosition: 0, state: "Free", })
        }
        setPreviewTables([...tables])

    }, [tableCapacity, totalTables])

    const lastFlat=(flats)=>{

let flatsNumber=[]
if(flats){
    flats?.map((flat)=>flatsNumber.push(Number(flat.number)))
}else{
    alertService.error('Error cargando listado de pisos')
}


const lastFlatCreated=Math.max(...flatsNumber)
setFlat(lastFlatCreated + 1)
    }
    useEffect(() => {
        lastFlat(flats)
        handleCreateVirtualRoom()
        return () => setPreviewTables([])
    }, [handleCreateVirtualRoom,flats])

    const handleClick = () => {
        const existsFlat = flats.find(prev => prev.number === Number(flat))
        if (existsFlat) {
            return setError(`Piso ${existsFlat.number} ya existe`);
        }
        setVirtualRoom({ number: flat, tables: previewTables })
        setUpdateTables(true)
        onCloseModal()
    }
    const changeNumberFlat=()=>{
setTotalTables('')
    }
    const handleChangeNumberFlat = (e) => {
        const number = e.target.value

        if (number < 0 || number > 100) {
            return setTotalTables(totalTables)
        }

        if ( number === 0) {
            return setTotalTables(1)
        }
        if(number===''){
            setTotalTables('')
        }

        const numbers = /^[0-9]+$/;

        if (number.match(numbers)) {
            return setTotalTables(number)
        }
    }

    const handleChangeTableCapacity = (e) => {
        const number = e.target.value

        if (number < 0 || number > 100) {
            return setTableCapacity(tableCapacity)
        }
        
        if ( number === 0) {
            return setTableCapacity(1)
        }
        if(number===''){
            return setTableCapacity('')
        }
        const numbers = /^[0-9]+$/;

        if (number.match(numbers)) {
            return setTableCapacity(number)
        }
    }

    const handleChangeFlat = (e) => {
        const number = e.target.value

        if (number < 0 || number > 100) {
            return setFlat(flat)
        }
        
        if ( number === 0) {
            return setFlat(1)
        }
        if(number===''){
            return setFlat('')
        }
        const numbers = /^[0-9]+$/;
        
        if (number.match(numbers)) {
            return setFlat(number)
        }
    }

    return (
        <div>
            <button className="border rounded-md px-4 py-1 w-full" onClick={onOpenModal}>Nuevo Piso +</button>
            <Modal
                open={open}
                onClose={onCloseModal}
                center
                animationDuration={100}
                closeIcon={<></>}
            >
                <div className="w-full ">
                    <h2 className="text-xl">Nuevo Piso</h2>
                    <div className={isSm?"grid grid-flow-col gap-x-4 my-4":"grid  gap-x-4 my-4"}>
                        <TextField
                            id="standard-number"
                            label="Número de Mesas"
                            type="number"
                            InputProps={{
                                inputProps: { max: 1000, min: 1 }
                            }}
                            InputLabelProps={{
                                shrink: true,
                            }}
                            variant="standard"
                            value={totalTables}
                            onChange={handleChangeNumberFlat}
                            onClick={changeNumberFlat}
                            onBlur={()=>totalTables!==''?setTotalTables(totalTables):setTotalTables(1)}
                        />
                        <TextField
                            id="standard-table-capacity"
                            label="Número de puestos"
                            type="number"
                            InputProps={{
                                inputProps: { max: 100, min: 1 }
                            }}
                            InputLabelProps={{
                                shrink: true,
                            }}
                            variant="standard"
                            value={tableCapacity}
                            onChange={handleChangeTableCapacity}
                            onClick={()=>setTableCapacity('')}
                            onBlur={()=>tableCapacity!==''?setTableCapacity(tableCapacity):setTableCapacity(1)}
                        />
                        <TextField
                            id="standard-flat"
                            label="Número de Piso"
                            type="number"
                            InputProps={{
                                inputProps: { max: 100, min: 1 }
                            }}
                            InputLabelProps={{
                                shrink: true,
                            }}
                            variant="standard"
                            value={flat}
                            onChange={handleChangeFlat}
                            onClick={()=>setFlat('')}
                            onBlur={()=>flat!==''?setFlat(flat):setFlat(1)}
                        />
                    </div>
                    {totalTables===''?<div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5  gap-x-1 gap-y-1 mt-2 font-nexa `}>
                        
                           <div  className="flex flex-col items-center   py-1 w-24 h-8">
                                
                                
                            </div>
                            <div  className="flex flex-col items-center   py-1 w-24 h-8">
                                
                                
                                </div>
                        
                    </div>
                    :<div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5  gap-x-1 gap-y-1 mt-2 font-nexa `}>
                        {previewTables?.map((table, index) => {
                            return <div key={index} className="flex flex-col items-center border-2 border-purple-goin py-1">
                                <h4 className="">Mesa {table.number}</h4>
                                <InputNumber
                                    defaultValue={table.tableCapacity}
                                    setPreviewTables={setPreviewTables}
                                    number={table.number}
                                />
                            </div>
                        })}
                    </div>}
                    <div className="flex items-end justify-end gap-x-2 mt-4">
                        {
                            error && <label className="mr-4 mb-1 text-red-500">{error}</label>
                        }
                        <button
                            onClick={onCloseModal}
                            className="rounded-md border border-gray-300 shadow-sm px-4 py-1 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none">Cancelar</button>
                        <button
                            onClick={handleClick}
                            className={(totalTables==='' || flat==='' || tableCapacity==='')?"pointer-events-none rounded-md border border-transparent shadow-sm px-3 py-1 bg-green-400 text-base font-medium text-white hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ":"rounded-md border border-transparent shadow-sm px-3 py-1 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 "}>
                            Generar Piso
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}

export default NewStructure