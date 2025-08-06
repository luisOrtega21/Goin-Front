
const ContainerWidget = ({ title, cols, children, customClassname }) => {
    const columns = {
        1: "col-span-1",
        2: "col-span-2",
        3: "col-span-3",
        4: "col-span-4",
        5: "col-span-5",
        6: "col-span-6",
        7: "col-span-7",
        8: "col-span-8",
        9: "col-span-9",
        10: "col-span-10",
        11: "col-span-11",
        12: "col-span-12"
    }

    const span = columns[cols] || "col-span-1"

    const className = customClassname ? customClassname : `${span} border py-2 px-3`

    return (
        <div className={className}>
            <h1 className="text-gray-500 capitalize">{title}</h1>
            <div className="flex flex-col items-center pt-4">
                {children}
            </div>
        </div>
    )
}

export default ContainerWidget
