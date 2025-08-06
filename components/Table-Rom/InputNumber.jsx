import { useEffect, useState } from 'react'
import useMediaQuery from '../../hooks/useMediaQuery'

function InputNumber({ defaultValue = 4, setPreviewTables, number }) {
    const [value, setValue] = useState(defaultValue)
    const isSm = useMediaQuery(' (min-width: 640px)');
    useEffect(() => {
        setValue(defaultValue)
    }, [defaultValue])

    const handleChange = (e) => {
        const number = e.target.value
        if (number < 0 || number > 20) return value
        if ( number === 0) {
            return setValue(1)
        }
        if(number===''){
            return setValue('')
        }
        const numbers = /^[0-9]+$/;

        if (number.match(numbers)) {
            return setValue(number)
        }

        return value

    }

    const increase = () => {
        setValue(prev => {
            const currentCapacity = Number(prev) + 1

            setPreviewTables(prev => {
                const index = prev.findIndex((table) => table.number === number)
                prev[index].tableCapacity = currentCapacity
                return prev
            })

            return currentCapacity
        })
    }

    const decrease = () => {
        setValue(prev => {
            const prevValue = Number(prev)
            if (prevValue === 1) return prev
            if (!prevValue) return 0

            const currentCapacity = Number(prev) - 1

            setPreviewTables(prev => {
                const index = prev.findIndex((table) => table.number === number)
                prev[index].tableCapacity = currentCapacity
                return prev
            })

            return currentCapacity
        })
    }

    return (
        <div className={isSm?"flex justify-center gap-x-1":"flex justify-center"}>
            <button className="bg-blue-goin px-1 flex items-center justify-center text-white" onClick={increase} >
                <svg className="w-5 h-5" data-darkreader-inline-stroke="" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            </button>
            <input
                type="text"
                className="flex-none w-3/6 focus:outline-none text-center"
                //defaultValue={defaultValue}
                value={value}
                onChange={handleChange}
                onClick={()=>setValue('')}
                onBlur={()=>value!==''?setValue(value):setValue(1)}
            />
            <button className="bg-blue-goin px-1  flex items-center justify-center text-white" onClick={decrease} >
                <svg className="w-5 h-5" data-darkreader-inline-stroke="" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </button>
        </div >
    )
}

export default InputNumber
