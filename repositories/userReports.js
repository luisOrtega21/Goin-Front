import { useMutation, useQuery, useQueryClient } from "react-query"
import { BASE_URL_PURCHASES_SERVICE } from '../config/variables'
import { useCookie } from "../hooks/useStorage"
import { bytesToPdf, idGenerator } from "../utils/commonFunctions"

const useReports = ({ initial, end,productId }) => {
    const [token] = useCookie({key: 'goin-token'})
    const userId='ae99a2c3-fd64-4190-8639-3e2b5df13442'

    const client = useQueryClient()
    const { data: getPrintSaleProduct, isLoading: loadingGetPurchases } = useQuery("getPrintSaleProduct", async () => {
        const response = await fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Report/PrintSaleProduct?initialDate=${initial}&endDate=${end}`, {
            method: "GET",
          headers: { Authorization: token }
        })
        return await response.json()
    },{enabled: false})

    const {data:info, isLoading, mutateAsync: getManualPrintSaleProduct } = useMutation("getManualPrintSaleProduct", async ({ initial, end,productId}) => {
        let prod
        if(productId!==null){

if(productId.id!==-1 ){
    prod=`&productId=${productId.id}`
}else{
    prod=''
}
        }else{
            prod=''
        }
     
        

        const response = await fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Report/PrintSaleProduct?initialDate=${initial}&endDate=${end}${prod}`, {
            method: "GET",
            headers: { Authorization: token }
        })
        const data=await response.json()
    
    
if(data!==''){
    const formatedData=bytesToPdf(data)
    return [{id:idGenerator(),name:'Reporte',pdfUrl:formatedData}]
}else{
    return []
}       
       
    }, {
        onSuccess: (data) => {
            const previousTodos = client.getQueryData(['getPrintSaleProduct'])
            client.setQueryData(['getPrintSaleProduct'], data)
            return { data }
        }
    })

    const { data:billsOnTheDay, isLoading:loadBills, } = useQuery("getReportBillOnTheDay", async () => {
        const response = await fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Report/PrintSaleProduct?initialDate=${initial}&endDate=${end}&userId=${userId}`, {
            method: "GET",
          headers: { Authorization: token }
        })
        return await response.json()
    },{enabled: false})

    const {data:data, isLoading:isLoadingBillsOnTheDay, mutateAsync: getReportBillOnTheDay } = useMutation("getManualReportBillOnTheDay", async ({ initial, end}) => {
       
         
 
         const response = await fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Report/ReportBillOnTheDay?initialDate=${initial}&endDate=${end}&userId=${userId}`, {
             method: "GET",
             headers: { Authorization: token }
         })
         const data=await response.json()
     
     
       if(data!==''){
        const formatedData=bytesToPdf(data)
        return [{id:idGenerator(),name:'Reporte',pdfUrl:formatedData}]
       }else{
           return []
       }
        
      
     }, {
         onSuccess: (data) => {
             const previousTodos = client.getQueryData(['getReportBillOnTheDay'])
             client.setQueryData(['getReportBillOnTheDay'], data)
             return { data }
         }
     })
 

    const { isLoading: loadingNewPurchase, error: errorNewPurchase, mutateAsync: createOrderMutate } = useMutation("createOrder", async ({ order }) => {        
        await fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Purchase`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: token },
            body: JSON.stringify({ clientId: order.clientId, tables: order.tables, orderItems: order.orderItems })
        })
        // return await res.json()
    }, { onSuccess() { client.invalidateQueries("getOrders") } })

    const manualGetPrintSaleProduct = async ({initial, end,productId}) => {
        try {
            await getManualPrintSaleProduct({initial, end,productId})
        } catch (error) {
            
            throw new Error(error)
        }
    }
    
    const manualGetReportBillOnTheDay = async ({initial, end}) => {
        try {
            await getReportBillOnTheDay({initial, end})
        } catch (error) {
            throw new Error(error)
        }
    }


    return {
        getPrintSaleProduct: getPrintSaleProduct,
        isLoading:isLoading,
        isLoadingBillsOnTheDay:isLoadingBillsOnTheDay,
        billsOnTheDay:billsOnTheDay,
        manualGetPrintSaleProduct,
        manualGetReportBillOnTheDay,
        
    }
}

export default useReports