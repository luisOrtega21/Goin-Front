import React,{useState,useEffect} from 'react';
import currencyFormatter from "../../utils/formats/currencies/col";


const TotalCounter=({total,handleFinalAmount, marginDiff,className})=>{
const [final,setFinal]=useState(0)

useEffect(() => {
    if(total.length>0){
        const finalValue=total.reduce((a,b)=>a+b)
        setFinal(finalValue)
        handleFinalAmount(finalValue)
    }else{
        setFinal(0)
        handleFinalAmount(0)
    }
   
}, [total])
return <><div className={`flex flex-row justify-end mt-6 ${className}`}>
            <h1 className='font-thin font-nexa text-gray-600 text-lg'>
                Total:<span className='text-black text-xl'>{currencyFormatter.format(Number(final))}</span>
            </h1>
        </div>
        {marginDiff ? (<div className="flex flex-row justify-end mt-12"><span><b className='text-red-600'>¡Cuidado!</b> No se cumple el margen de utilidad esperado</span></div>) : null}
        </>
}
export default TotalCounter