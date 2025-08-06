import Buys from './Buys'
import CashClosing from './CashClosing'
import CashOpening from './CashOpening'
import DailySales from './DailySales'

const WidgetsCashier = () => {
    return (
        <div className="grid grid-cols-2 gap-2 my-4 ">
            <DailySales />
            <Buys />
            <CashOpening />
            <CashClosing />
        </div>
    )
}

export default WidgetsCashier
