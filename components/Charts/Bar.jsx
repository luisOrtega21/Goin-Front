import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ChartBar = ({ data, title }) => {
    data=data.length>0?data:[{name:'Sin ventas',value:0}]
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
          return (
            <div className="bg-gray-200 p-4 bg-opacity-50">
              <p className="label">{`${label}`}</p>
             
              <p className="desc">Ventas :{payload[0].value}</p>
            </div>
          );
        }
      
        return null;
      };
    return (
        <div className="border flex flex-col items-center justify-around md:col-span-2 m-1 md:flex-col md:items-center md:justify-evenly">
            <h1 className="text-center">{title}</h1>
            <ResponsiveContainer width={"99%"} height={200} >
                <BarChart
                    // width={500}
                    // height={300}
                    data={data}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />}/>
                    <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default ChartBar