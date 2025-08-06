
function WidgetCard({ data, title }) {
    
    return (
        <div className="flex flex-row items-center justify-center border mx-1 mt-1 mb-1 px-2">
            <div className="text-center">
                <h1>   {title}</h1>
                <p className="font-normal">
                    {data[0].name}
                </p>
                <p>
                    {data[0].value}
                </p>
            </div>
        </div>
    )
}

export default WidgetCard
