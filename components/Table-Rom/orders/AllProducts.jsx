import { useCallback, useEffect, useState } from 'react'
import Modal from 'react-responsive-modal'
import useToggle from '../../../hooks/useToggle'
import useProducts from '../../../repositories/useProducts'
import GenericTabs from '../../Tabs/GenericTabs'
import CategoryTabs from '../../Tabs/categoryTabs'

const AllProducts = () => {
    const { products, loadingProducts } = useProducts()
    const [value, toggleValue] = useToggle(false)
    const [productsOrderbyCategory, setProductsOrderByCategory] = useState([])


    useEffect(() => {
        if (!products) return
        orderByCategories()
    }, [products, orderByCategories])

    const orderByCategories = useCallback(() => {
        const all = []
        const productsByCategory = {}

        for (let product of products) {
            if (product.productType.id in productsByCategory) {
                productsByCategory[product.productType.id]
                const index = all.findIndex(category => category.id)
                if (index !== -1) {
                    all[index].products.push(product)
                }
            } else {
                productsByCategory[product.productType.id] = product.productType.name
                let category = {
                    id: product.productType.id,
                    name: product.productType.name,
                    products: new Array(product)
                }
                all.push(category)
            }
        }


        all.push(
            {
                id: "asjdofjiasdiofdf",
                name: "segunda categoria",
                products: new Array({
                    id: "sjfoisdjf",
                    name: "producto otro",
                    salePrice: "15.51"
                }, {
                    id: "sjfoisdjf",
                    name: "producto otro",
                    salePrice: "15.51"
                })

            }
        )
        
        setProductsOrderByCategory(all)
    }, [products])

    return (
        <>
            <button className="border hover:bg-purple-goin hover:text-white border-purple-goin text-purple-goin px-2 rounded-md" onClick={() => toggleValue(true)}>Mostrar Productos</button>
            <Modal
                open={value}
                onClose={() => toggleValue(false)}
                styles={{ modal: { margin: 0, padding: 0 } }}
                classNames={{
                    modal: "w-screen"
                }}
                center
            >
                
            </Modal>
        </>
    )
}

export default AllProducts
