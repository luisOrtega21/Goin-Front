import ContainerWidget from '../ContainerWidget'

const TotalSalesCategory = () => {
    const sales = [
        { id: 1, category: "Platos a la Carta", total: 45 },
        { id: 2, category: "Almuerzos", total: 100 },
        { id: 3, category: "Comida China", total: 2 },
    ]

    return (
        <ContainerWidget title="Total de ventas por Categorías" cols={2} customClassname="border border-red-500">
            <ul>
                {
                    sales.map(item => {
                        return <li key={item.id}>{item.category} - {item.total} ventas </li>
                    })
                }
            </ul>
        </ContainerWidget>
    )
}

export default TotalSalesCategory
