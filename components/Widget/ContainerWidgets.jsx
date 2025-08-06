import Pie from '../Charts/Pie'
import ChartBar from '../Charts/Bar'
import WidgetCard from '../Widget/WidgetCard'

const ContainerWidgets = ({ widget }) => {
    const { type, data, title } = widget
    switch (type) {
        case "widget_pie":
            return <Pie data={data} title={title} />
        case "widget_card":
            return <WidgetCard data={data} title={title} />
        case "widget_list":
            return <ChartBar data={data} title={title} />
        default:
            return <p>Widget no encontrado {type}</p>
    }
}

export default ContainerWidgets
