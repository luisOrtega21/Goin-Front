import { useQuery, useMutation, useQueryClient } from "react-query"
import { BASE_URL_ORDERS_SERVICE } from "../config/variables"
import { useCookie } from "../hooks/useStorage"
import { alertService } from "../service/AlertService"

export const useOrders = ({ id }) => {
    
    const [token] = useCookie({key: 'goin-token'})
    const [userId] = useCookie({ key: "goin-userId" });
    const [userName] = useCookie({ key: "goin-userName" });
    const client = useQueryClient()
    const { data: orders, isLoading: loadingOrders, error: errorOrders } = useQuery("getOrders", async () => {
        const res = await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order`, {
            headers: { Authorization: token }
        })
        return await res.json()
    })

    const { data: order, isLoading: loadingOrder, error: errorOrder, refetch: getOrderQuery } = useQuery("getOrder", async () => {
        const res = await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order/${id}`, {
            headers: { Authorization: token }
        })
        return await res.json()
    }, { enabled: false })

    const getOrder = async () => {
        if(!id) return;
        try {
            await getOrderQuery({ id })
        } catch (error) {
            throw new Error(error)
        }
    }

    const { isLoading: loadingCreateOrder, error: errorCreateOrder, mutateAsync: createOrderMutate } = useMutation("createOrder", async ({ order }) => {        
       const res= await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: token },
            body: JSON.stringify({ clientId: order.clientId, tableId: order.tableId, orderItems: order.orderItems, total:order.total,waiterId:userId,userName:userName })
        })
        if(res.status===201 || res.status===200 || res.status===204 ){
            alertService.success("Orden creada correctamente.");
            return res.status
          } else {
            return res.text().then(text => {
              alertService.error(text);
              throw new Error(text)})
           
          }
    }, { onSuccess() { client.invalidateQueries("getOrders") } })

    const { isLoading: loadingUpdateOrder, error: errorUpdateOrder, mutateAsync: updateOrderMutate } = useMutation("updateOrder", async ({ id, orderItems,clientId, total, tableId }) => {

        const res = await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", Authorization: token},
            body: JSON.stringify({ clientId: clientId, id:id, orderItems: orderItems, total: total, tableId: tableId,waiterId:userId,userName:userName  })
        })
        if(res.status===201 || res.status===200 || res.status===204 ){
            alertService.success("Orden actualizada correctamente.");
            return;
          } else {
            return res.text().then(text => {
              alertService.error(text);
              throw new Error(text)})
           
          }

        return await res.json()
    }, { onSuccess() { client.invalidateQueries("getOrders") } })

    const { isLoading: loadingPatchOrder, error: errorPatchOrder, mutateAsync: patchOrderMutate } = useMutation("patchOrder", async ({ id, orderItems,clientId, total, tableId,tableHasOrderId }) => {
let baseOrderId=tableHasOrderId?`&baseOrderId=${tableHasOrderId}`:`&baseOrderId=00000000-0000-0000-0000-000000000000`

        const res = await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order/OrderTransfer/${id}?tableId=${tableId}${baseOrderId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", Authorization: token},
          
        })
        if(res.status===201 || res.status===200 || res.status===204 ){
            alertService.success("Orden actualizada correctamente.");
            return;
          } else {
            return res.text().then(text => {
              alertService.error(text);
              throw new Error(text)})
           
          }

        return await res.json()
    }, { onSuccess() { client.invalidateQueries("getOrders") } })

    const { isLoading: loadingDeleteOrder, errorDeleteOrder, mutateAsync: deleteOrderMutate } = useMutation("deleteOrder", async ({ orderIds }) => {
        try {
           const res= await fetch(`${BASE_URL_ORDERS_SERVICE}/api/Order/${orderIds}`, {
                method: 'DELETE',
                headers: { Authorization: token }
            })

            if(res.status===201 || res.status===200 || res.status===204 ){
                alertService.success("Orden eliminada correctamente.");
                return;
              } else {
                return res.text().then(text => {
                  alertService.error(text);
                  throw new Error(text)})
               
              }
        } catch (error) {
           console.log(error)
        }


    }, { onSuccess() { client.invalidateQueries("getOrders") } })


    const createOrder = async ({ order }) => {
        try {
           const res= await createOrderMutate({ order })
           return res
        } catch (error) {
           console.log(error)
        }
    }

    const updateOrder = async ({ id, orderItems,clientId, total, tableId }) => {
        try {
            await updateOrderMutate({ id, orderItems,clientId, total, tableId })
        } catch (error) {
            console.log(error)
        }
    }
    const patchOrder = async ({ id, orderItems,clientId, total, tableId,tableHasOrderId }) => {
        try {
            await patchOrderMutate({ id, orderItems,clientId, total, tableId,tableHasOrderId })
        } catch (error) {
            console.log(error)
        }
    }

    const deleteOrder = async ({ orderIds }) => {
        try {
            await deleteOrderMutate({ orderIds })
        } catch (error) {
            console.log(error)
        }
    }

    return {
        orders,
        loadingOrders,
        errorOrders,
        getOrder,
        order,
        loadingOrder,
        errorOrder,
        createOrder,
        loadingCreateOrder,
        errorCreateOrder,
        updateOrder,
        loadingUpdateOrder,
        errorUpdateOrder,
        patchOrder,
        loadingPatchOrder,
        errorPatchOrder,
        deleteOrder,
        loadingDeleteOrder,
        errorDeleteOrder
    }
}