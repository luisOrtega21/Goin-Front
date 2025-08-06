import { useOrders } from '../repositories/useOrders'

function Test() {
    const { getOrder, order, orders, createOrder, deleteOrder, updateOrder } = useOrders({ id: '200f2744-9f83-4ed0-bf02-a665600a06c6' })

    return (
        <div>
            <button className="w-full bg-blue-goin py-1" onClick={() => getOrder()}>xxxxx</button>
            <div className="p-4 m-4 border border-purple-goin">
                <h1>Orden</h1>
                {JSON.stringify(order, null, 4)}
            </div>

            <div className="p-4 m-4 border border-purple-goin">
                <h1>Orders</h1>
                <div className="">
                    {JSON.stringify(orders, null, 2)}
                </div>
            </div>
            <div className="p-4 m-4 border border-purple-goin">
                <h1>Create Order</h1>
                <div className="">
                    <button onClick={() => {
                        const order = {
                            clientId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                            tables: [
                                {
                                    id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                                }
                            ],
                            orderItems: [
                                {
                                    productId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                                    quantity: 0,
                                    customization: "Unas papitas",
                                    orderIngredients: [
                                        {
                                            id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                                        }
                                    ]
                                }
                            ]
                        }
                        createOrder({ order })
                    }}>Crear order</button>
                </div>
            </div>

            <div className="m-4 p-4 border border-purple-goin">
                <button onClick={() => deleteOrder({ orderIds: "26405e7e-4c25-40be-e34f-08d9aba6459b" })}>delete</button>
            </div>
            <div className="m-4 p-4 border border-purple-goin">
                <button onClick={() => {
                    const order = {
                        clientId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                        tables: [
                            {
                                id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                            }
                        ],
                        orderItems: [
                            {
                                productId: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                                quantity: 5,
                                customization: "unas Papotas",
                                orderIngredients: [
                                    {
                                        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
                                    }
                                ]
                            }
                        ]
                    }
                    updateOrder({ id: "82be71a5-4879-432e-3650-08d9aaf3493b", order })
                }}>Update</button>
            </div>
        </div>
    )
}

export default Test
