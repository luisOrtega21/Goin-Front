const OrderedProducts = ({ orderedProducts }) => {
    return (
        <div className="flex flex-col justify-between h-96">
            <h1 className="ml-5">Orden</h1>
            <ul className="h-full overflow-y-auto" >
                <li className="grid grid-cols-3 text-center">
                    <p>Producto</p>
                    <p>Precio</p>
                    <p>Unidades</p>
                </li>
                {
                    orderedProducts.map(product => {
                        return <li key={product.id} className="grid grid-cols-3 text-center" >
                            <p>
                                {product.name}
                            </p>
                            <p>
                                {product.salePrice}
                            </p>
                            <p>
                                {product.units}
                            </p>
                        </li>
                    })
                }
            </ul>
        </div>
    )
}

export default OrderedProducts
