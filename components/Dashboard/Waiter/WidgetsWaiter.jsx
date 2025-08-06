import ReportsSalesUser from './ReportsSalesUser'
import ShiftManagement from './ShiftManagement'

const WidgetsWaiter = () => {
    return (
        <div className="grid grid-cols-2 gap-2">
            <ReportsSalesUser />
            <ShiftManagement />
        </div>
    )
}

export default WidgetsWaiter
