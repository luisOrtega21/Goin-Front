import TotalSalesCategory from './TotalSalesCategory'
import EmployeesAvailableByDay from './EmployeesAvailableByDay'
import BestSellingProduct from './BestSellingProduct'


const WidgetsAdmin = () => {
    return (
        <div className="grid grid-cols-3 gap-x-2 my-4 py-2 ">
            <TotalSalesCategory />
            <EmployeesAvailableByDay />
            <BestSellingProduct />
        </div>
    )
}

export default WidgetsAdmin
