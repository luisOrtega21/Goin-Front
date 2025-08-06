import { useMutation, useQuery, useQueryClient } from "react-query"
import { BASE_URL_ARCHING_SERVICE } from '../config/variables'
import { useCookie } from "../hooks/useStorage"
import { alertService } from "../service/AlertService";


const useCashRegister = ({ initial, end }) => {
    const [token] = useCookie({key: 'goin-token'})

    const client = useQueryClient()
    const { data: archings, isLoading: loadingGetArchings } = useQuery("getArchings", async () => {
        const response = await fetch(`${BASE_URL_ARCHING_SERVICE}/api/Arching?initialDate=${initial}&endDate=${end}`, {
            method: "GET",
          headers: { Authorization: token }
        })
        return await response.json()
    },{enabled: false})

    const {data:info, isLoading, mutateAsync: updateArchingsMutation } = useMutation("updatePurchases", async ({ initial, end}) => {
        const response = await fetch(`${BASE_URL_ARCHING_SERVICE}/api/Arching?initialDate=${initial}&endDate=${end}`, {
            method: "GET",
            headers: { Authorization: token }
        })
        return await response.json();
    }, {
        onSuccess: (data) => {
            const previousTodos = client.getQueryData(['getArchings'])
            client.setQueryData(['getArchings'], data)
            return { data }
        }
    })

    const { isLoading: loadingNewPurchase, error: errorNewPurchase, mutateAsync: createOrderMutate } = useMutation("createOrder", async ({ order }) => {        
        await fetch(`${BASE_URL_ARCHING_SERVICE}/api/Arching`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: token },
            body: JSON.stringify({ clientId: order.clientId, tables: order.tables, orderItems: order.orderItems })
        })
        // return await res.json()
    }, { onSuccess() { client.invalidateQueries("getOrders") } })

    const manualGetArchings = async ({initial, end}) => {
        try {
            await updateArchingsMutation({initial, end})
        } catch (error) {
          console.log(error)
            throw new Error(error)
        }
    }
    const deleteArching = useMutation(
        "deleteIngredient",
        async (arching) => {
          const res = await fetch(
            `${BASE_URL_ARCHING_SERVICE}/api/Arching/${arching}`,
            {
              headers: {
                accept: "*/*",
                "Content-Type": "application/json-patch+json",
                Authorization: token,
              },
              method: "DELETE",
            }
          );

          if (res.status===201 || res.status===200 || res.status===204 ) {
            alertService.success("Arqueo anulado correctamente.");
            return;
          } else {
            return res.text().then(text => {
              alertService.error(text);
              throw new Error(text)})
           
          }
          
          
        }
      );

      const deleteArchingMethod= async (arching, setShowModal) => {
        try {
          await deleteArching.mutateAsync(arching);
          setShowModal(false);
        } catch (error) {
          console.log(error)
        }
      };
    return {
        archings: archings,
        isLoading:isLoading,
        manualGetArchings,
        deleteArchingMethod
    }
}

export default useCashRegister