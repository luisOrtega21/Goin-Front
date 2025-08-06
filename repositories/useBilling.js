import { useMutation, useQuery, useQueryClient } from "react-query"
import { BASE_URL_BILLING_SERVICE } from '../config/variables'
import { useCookie } from "../hooks/useStorage"
import { alertService } from "../service/AlertService"

const useBilling = ({ initial, end }) => {
    const [token] = useCookie({key: 'goin-token'})

    const client = useQueryClient()
    const { data: billings, isLoading: loadingGetBillings } = useQuery("getBillings", async () => {
        const response = await fetch(`${BASE_URL_BILLING_SERVICE}/api/Bill/GetBillByDatesAsync?initialDate=${initial}&endDate=${end}`, {
            method: "GET",
            headers: { Authorization: token }
        })
        return await response.json()
    },{enabled: false})

    const { data: GetPaymentStatus, isLoading: loadingGetPaymentStatus } = useQuery("GetPaymentStatus", async () => {
        const response = await fetch(`${BASE_URL_BILLING_SERVICE}/api/Bill/GetPaymentStatus`, {
            method: "GET",
            headers: { Authorization: token }
        })
        return await response.json()
    })

    

    const { isLoading: loadingUpdateBillings, mutateAsync: updateBillingMutation } = useMutation("updateBillings", async ({ initial, end}) => {
       
        const response = await fetch(`${BASE_URL_BILLING_SERVICE}/api/Bill/GetBillByDatesAsync?initialDate=${initial}&endDate=${end}`, {
            method: "GET",
            headers: { Authorization: token }
        })
        return await response.json();
    }, {
        onSuccess: (data) => {
            const previousTodos = client.getQueryData(['getBillings'])
            client.setQueryData(['getBillings'], data)
            return { data }
        }
    })

    const { isLoading: loadingCreateBill, error: errorCreateBill, mutateAsync: createBillMutate } = useMutation("createBill", async ( bill ) => {  
        
        const res=await fetch(`${BASE_URL_BILLING_SERVICE}/api/Bill`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: token },
            body: JSON.stringify(bill)
        })

        if(res.status===201 || res.status===200 || res.status===204 ){
            alertService.success("Factura creada correctamente.");
            return;
          } else {
            return res.text().then(text => {
              alertService.error(text);
              throw new Error(text)})
           
          }

        
    }, { onSuccess() { client.invalidateQueries("getOrders") } })

    const manualGetBillings = async ({initial, end}) => {
        try {
            await updateBillingMutation({initial, end})
        } catch (error) {
            throw new Error(error)
        }
    }
    const createBill = async ( bill,resetForms ) => {
        
        try {
            await createBillMutate( bill )
            resetForms.formik.resetForm()
            resetForms.setInputList([
                {
                  ingredient: "",
                  exists: "",
                  unitValue: "",
                  presentation: "",
                  quantity: "",
                  totalProduct: 0,
                  newUnitValue: "",
                },
              ])
        } catch (error) {
            console.log(error)
        }
    }
    return {
        billings: billings,
        GetPaymentStatus:GetPaymentStatus,
      
        createBill,
        manualGetBillings
    }
}

export default useBilling