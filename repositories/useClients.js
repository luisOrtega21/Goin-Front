
import { useQuery, useMutation, useQueryClient } from "react-query"
import { BASE_URL_CLIENTS_SERVICE } from '../config/variables';
import { useCookie } from '../hooks/useStorage';

const useClients = () => 
{
    const [token] = useCookie({key: 'goin-token'})
    const client = useQueryClient()
    const { data: clients, isLoading: loadingOrders, error: errorOrders } = useQuery("getClients", async () => {
        const res = await fetch(`${BASE_URL_CLIENTS_SERVICE}/api/Client`, {
            headers: { Authorization: token }
        })
        return await res.json()
    })

   return {
       clients:clients
   }
}

export default useClients;