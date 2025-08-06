import { useQuery } from 'react-query'
import { BASE_URL_WIDGETS_SERVICE } from '../config/variables'
import { useCookie } from "../hooks/useStorage"
import currencyFormatter from '../utils/formats/currencies/col'

export default function useWidgets({ roles }) {
    const [token] = useCookie({key: 'goin-token'})
    const { isError, isLoading, data } = useQuery("getWidgets", async () => {
        const response = await fetch(`${BASE_URL_WIDGETS_SERVICE}/api/Widget/GetAllWidgetAsync`, {
            method: "GET",
            headers: { Authorization: token }
        })
        const res= await response.json()
        
const formatedWidgets=Object.values(res.widgets[0]).map((widget)=>{
    if(widget.role==='Administrador'){
        widget.role='Administrator'
    }
    if(widget.title==="Cierre de caja"){
        widget.data[0]?.value=currencyFormatter.format(Number(widget.data[0]?.value))
    }

    return widget
})

        const data=formatedWidgets
        
        return data
    })

    return {
        widgets: data && data.filter(widget => roles.includes(widget?.role)) ,
        isLoading,
        isError
    }
}