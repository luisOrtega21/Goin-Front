import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

export default function Modal({show, onClose, children, icon,title, onSubmit, background, containerClasses,acceptIsActive}) {
    const [isBrowser, setIsBrowser] = useState(false)

    useEffect(() => {
        setIsBrowser(true)
        
    }, [])

    const handleClose = (e) => {
        e.preventDefault()
        onClose();
    }

    const modalContent = show ? (
        <div className="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className={`inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle w-full md:${window.location.pathname!="/administration/categories"?'w-4/5':'w-2/4	'}	${containerClasses}`}>
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 dark:bg-gray-800		">
                <div className='flex flex-col items-center'>
                    <div className="flex flex-col justify-center items-center w-full md:flex md:flex-row md:justify-start ">
                    <div className={background} >
                    {icon}
                </div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900 ml-2 dark:text-gray-300" id="modal-title">
                        {title}
                    </h3>
                    </div>
               
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    
                    <div className="w-full">
                        {children}
                    </div>
                </div>
                </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse dark:bg-gray-800	">
                <button onClick={onSubmit} type="button" className={acceptIsActive?"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm":"w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-400 text-base font-medium text-white hover:bg-green-500 pointer-events-none opacity-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"}>
                Aceptar
                </button>
                <button onClick={handleClose} type="button"  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none  sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                Cancelar
                </button>
            </div>
            </div>
        </div>
        </div>
    ) : null
    
    if (isBrowser) {
        return ReactDOM.createPortal(
            modalContent,
            document.getElementById('modal-root')
        )
    } else {
        return null
    }
}