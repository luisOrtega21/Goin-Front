import { useMutation, useQuery, useQueryClient } from "react-query"
import { BASE_URL_PURCHASES_SERVICE } from '../config/variables'
import { useCookie } from "../hooks/useStorage"

const usePurchases = ({ initial, end }) => {
    const [token] = useCookie({key: 'goin-token'})

    const client = useQueryClient()
    const { data: purchases, isLoading: loadingGetPurchases } = useQuery("getPurchases", async () => {
        const response = await fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Purchase/GetPurchaseSearch?initialDate=${initial}&endDate=${end}`, {
            method: "GET",
          headers: { Authorization: token }
        })
        return await response.json()
    },{enabled: false})

    const {data:info, isLoading, mutateAsync: updatePurchaseMutation } = useMutation("updatePurchases", async ({ initial, end}) => {
        const response = await fetch(`${BASE_URL_PURCHASES_SERVICE}/api/Purchase/GetPurchaseSearch?initialDate=${initial}&endDate=${end}`, {
            method: "GET",
            headers: { Authorization: token }
        })
        return await response.json();
    }, {
        onSuccess: (data) => {
            const previousTodos = client.getQueryData(['getPurchases'])
            client.setQueryData(['getPurchases'], data)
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

    const manualGetPurchases = async ({initial, end}) => {
        try {
            await updatePurchaseMutation({initial, end})
        } catch (error) {
            throw new Error(error)
        }
    }

    return {
        purchases: purchases,
        isLoading:isLoading,
        manualGetPurchases
    }
}

export default usePurchases