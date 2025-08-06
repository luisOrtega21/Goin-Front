import LayoutMain from '../components/layouts/LayoutMain'
import useWidgets from '../repositories/useWidgets';
import ContainerWidgets from '../components/Widget/ContainerWidgets';
import { companyName, homeTitle } from "../config/variables";
import Head from 'next/head'
import CircularProgress from '@mui/material/CircularProgress';
import { parseCookie } from '../utils/commonFunctions';
import mockWidgets from '../fake-api/widgets.json'
import useUser from '../hooks/useUser';

// handle role and layout

const DefaultWidget = () => {
  return <div className="h-full flex flex-col items-center justify-center text-center">
    Ups! No se han podido cargar los widgets.
  </div>
}

export default function Home() {
  //const roles = ["admin", "cashier", "waiter"];
const {roles}=useUser()

  let { widgets, isLoading } = useWidgets({ roles })

 const widgetsByRol=mockWidgets.widgets?.filter(widget => roles?.includes(widget.role))
  
 

  if (isLoading) return (<><Head>
   <title>{companyName}-{homeTitle}</title>
  </Head><LayoutMain>
    
    <div className='w-full h-full flex items-center justify-center'>
    <CircularProgress />
    </div>
    </LayoutMain></>)



  if (!widgets) return (
   <>
<Head>
      <title>{companyName}-{homeTitle}</title>
</Head>
    <LayoutMain>
       <DefaultWidget />
      </LayoutMain>
    </>)
 if (widgets.length===0) return (
  <>
<Head>
     <title>{companyName}-{homeTitle}</title>
</Head>
   <LayoutMain>
   <div className="h-full flex flex-col items-center justify-center text-center">
    Ups! No hay widgets existentes para tu rol.
  </div>
     </LayoutMain>
   </>)
  return (
    <>
      <Head>
        <title>{companyName}-Inicio</title>
      </Head>
      <LayoutMain>
        <div className="h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 " >
          {
          //widgets.map(widget => {
            //return <ContainerWidgets
              //key={widget.title}
              //widget={widget}
            ///>
          //})
          widgets.map(widget => {
            return <ContainerWidgets
              key={widget.title}
              widget={widget}
            />
          })
          }
        </div>
      </LayoutMain>
    </>
  )
}

//export const getServerSideProps=async(context)=>{
  

  //const cookies = parseCookie(context.req.headers.cookie);
  
  //if(!cookies || !cookies['goin-token']){
    //return{
     // redirect:{
       // destination:'/',permanent:false
      //},
    //}
  //}
  //return {props:{}}
//}


