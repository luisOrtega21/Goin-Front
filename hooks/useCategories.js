import { useState } from "react";
import {useFormik} from 'formik';
import { alertService } from '../service/AlertService';

const useCategories = (initial) => 
{
    const formik = useFormik({
        initialValues: {
            name: initial.name,
        },
        enableReinitialize: true,
        validate: (values) => {
            const errors = {}
            if(!values.name){
                errors.name = 'Este campo es requerido';
            }
            return errors;
        }
    })

    return [formik]
}

export default useCategories;