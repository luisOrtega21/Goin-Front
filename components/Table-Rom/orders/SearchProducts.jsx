import { useEffect, useState } from 'react'
import Quantity from '../../QuantityButton/QuantityButton'
import useProducts from '../../../repositories/useProducts'
import AllProducts from './AllProducts'

const SearchProducts = ({ productSearch, setProductSearch, setOrderedProducts, productsSearchResults, setProductsSearchResults }) => {
    const { products } = useProducts()
    // const [productSearch, setProductSearch] = useState("");
    // const [productsSearchResults, setProductsSearchResults] = useState([])

    const handleProductSearch = (e) => {
        const search = String(e.target.value).toUpperCase()
        if (!search || search === "") {
            setProductSearch("")
            return setProductsSearchResults([])
        }

        const result = products?.filter(product => {
            return product.name.toUpperCase().indexOf(search) > -1 ||
                product.description.toUpperCase().indexOf(search) > -1
        })
        setProductSearch(e.target.value)
        setProductsSearchResults([...result])

    }

    const handleSelectProduct = (product) => {
        setOrderedProducts(prev => [...prev, { ...product, units: 1 }])
        setProductsSearchResults([])
        setProductSearch("")
    }

    const handleCleanSearch = () => {
        setProductsSearchResults([]);
        setProductSearch("")
    }

    return (
        <>
            <div className="flex my-2 mt-4">
                <input
                    type="text"
                    className="w-full text-center  focus:outline-none"
                    autoFocus={true}
                    placeholder="Buscar Productos"
                    value={productSearch}
                    onChange={handleProductSearch}
                />
                {
                    productsSearchResults.length > 0 || productSearch.length > 0 ?
                        <div className=" mr-4">
                            <button
                                onClick={handleCleanSearch}
                                className=" text-xl font-semibold"
                            >x</button>
                        </div> : <div className="mr-4"></div>
                }
            </div>
            {/* {
                productsSearchResults.length > 0 &&
                <ul className="absolute w-full border rounded-md mt-1 mr-5 bg-gray-100">
                    {productsSearchResults.map(product => {
                        return (
                            <li
                                key={product.id}
                                className="cursor-pointer flex justify-between px-2  py-1 hover:bg-gray-200"
                                onClick={() => handleSelectProduct(product)}
                            >
                                <div className="">
                                    <h4>{product.name}</h4>
                                    <p className="lowercase text-sm text-gray-500">{product.description}</p>
                                </div>
                                <p>${product.salePrice} cop</p>
                            </li>
                        )
                    })}
                </ul>
            } */}
        </>
    )
}

export default SearchProducts
