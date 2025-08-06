import { useQuery } from "react-query"
import { BASE_URL_PRODUCTS_SERVICE } from '../config/variables'
import { useCookie } from "../hooks/useStorage"

const useProducts = () => {
    const [token] = useCookie({key: 'goin-token'})

    const { isLoading: loadingProducts, data: products } = useQuery("getProducts", async () => {
        const res = await fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/GetProductOrder`, {
            headers: { Authorization: token }
        })
        return await res.json()
    })
    const { isLoading: loadingAllProducts, data: allProducts } = useQuery("getAllProducts", async () => {
        const res = await fetch(`${BASE_URL_PRODUCTS_SERVICE}/api/Product/GetAllProductAsync`, {
            headers: { Authorization: token }
        })
        return await res.json()
    })


    return {
        products,
        loadingProducts,
        allProducts,
        loadingAllProducts
    }

}

export default useProducts
