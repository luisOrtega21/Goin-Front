import { useState } from 'react'
import { TextField } from '@mui/material'
import Modal from 'react-responsive-modal'
import useTables from '../../../repositories/useTables'

function isInteger(str) {
    var n = Math.floor(Number(str));
    return n !== Infinity && String(n) === str && n >= 0;
}

const NewTable = ({ flatId, tableNumber }) => {
    const [error, setError] = useState(null)
    const [info, setInfo] = useState(null)
    const { newTable, loadingNewTable } = useTables(setError)
    const [table, setTable] = useState({ number: tableNumber + 1, tableCapacity: 5, state: 1, xPosition: 0, yPosition: 0, flatId })
    const [open, setOpen] = useState(false)
    const onOpen = () => { setOpen(true) }
    const onClose = (e) => {
        e?.preventDefault()
        setTable({ ...table, number: tableNumber + 1 })
        setError(null)
        setInfo(null)
        setOpen(false)
    }


    const handleChange = (e) => {52
        setError(null)
        setInfo(null)

        setTable({ ...table, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await newTable(table).then(()=> setTimeout(() => {
                onClose()
            }, 1000))

            //setInfo(`Mesa ${table.number} Agregada`)
           

        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div>
            <button className="border w-full border-blue-goin px-2 py-1 rounded-md text-blue-goin hover:bg-blue-goin hover:text-white" onClick={onOpen}>Agregar Mesa</button>
            <Modal
                open={open}
                onClose={onClose}
                center
                closeIcon={<></>}
            >
                <h1 className="">Agregar Mesa</h1>
                <form onSubmit={handleSubmit} className="w-64 grid grid-cols-2 gap-2 mt-4">
                    <TextField
                        id="standard-table-number"
                        label="Número de Mesa"
                        type="number"
                        InputProps={{
                            inputProps: { max: 100, min: 1 }
                        }}
                        InputLabelProps={{
                            shrink: true,
                        }}
                        variant="standard"
                        name="number"
                        value={table.number}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        id="standard-flats"
                        label="Número de puestos"
                        type="number"
                        InputProps={{
                            inputProps: { max: 100, min: 1 }
                        }}
                        InputLabelProps={{
                            shrink: true,
                        }}
                        variant="standard"
                        name="tableCapacity"
                        value={table.tableCapacity}
                        onChange={handleChange}
                        required
                    />
                    {
                        error && <p className="col-span-2 text-center text-red-500">
                            {error}
                        </p>
                    }
                    {
                        info && <p className="col-span-2 text-center text-green-500">
                            {info}
                        </p>
                    }
                    <div className="mt-3 col-span-2 flex justify-end gap-x-2">
                        <button
                            onClick={onClose}
                            className="rounded-md border border-gray-300 shadow-sm px-4 py-1 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none">Cancelar</button>
                        <button className="rounded-md border border-transparent shadow-sm px-3 py-1 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ">
                            {
                                loadingNewTable ? "Creando mesa..." : "Agregar mesa"
                            }
                        </button>
                    </div>
                </form>

            </Modal>
        </div>
    )
}

export default NewTable
