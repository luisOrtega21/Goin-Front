//VARIABLES
//RV: // At the end we are just going to use one variable which will be the Base_URL (https)
      // We leave the other variables for development purposes
      let URL = '13.82.6.229';
      let PORT='44360'
      if (process && process.env.NODE_ENV === 'development') {
            URL = 'localhost'
            PORT='44388'
     }
       
            
            export const BASE_URL = `https://${URL}:${PORT}`
            export const BASE_URL_TABLES_SERVICE = `https://${URL}:${PORT}`
            export const BASE_URL_CLIENTS_SERVICE=`https://${URL}:${PORT}`
            export const BASE_URL_PRODUCTS_SERVICE = `https://${URL}:${PORT}`
            export const BASE_URL_INGREDIENTS_SERVICE =`https://${URL}:${PORT}`
            export const BASE_URL_ORDERS_SERVICE = `https://${URL}:${PORT}`
            export const BASE_URL_PROVIDERS_SERVICE=`https://${URL}:${PORT}`
            export const BASE_URL_PURCHASES_SERVICE=`https://${URL}:${PORT}`
            export const BASE_URL_REMISSIONS_SERVICE=`https://${URL}:${PORT}`
            export const BASE_URL_WIDGETS_SERVICE=`https://${URL}:${PORT}`
            export const BASE_URL_BILLING_SERVICE = `https://${URL}:${PORT}`
            export const BASE_URL_ARCHING_SERVICE = `https://${URL}:${PORT}`
            export const BASE_URL_AUTH_SERVICE=`https://${URL}:${PORT}`
            export const BASE_URL_EMPLOYEES=`https://${URL}:${PORT}`
            
      
      //DEFAULT VALUE
      export const selectOption = "Selecciona una opción"
      export const requiredField = "Este campo es requerido"
      export const selectAcorrectOption = "Seleccione una opción valida"
      export const valueGraterThan0 = "El valor debe ser mayor a 0"
      export const valueGraterOrEqualTo0 = "El valor debe ser 0 o mayor"
      //TITLE VARIABLES
      export const companyName="GoIn"
      export const productTitle="Productos"
      export const promotionsTitle="Promociones"
      export const ingredientsTitle="Ingredientes"
      export const categoryTitle='Categorías'
      export const providerTitle='Proveedores'
      export const  tableTitle='Mesas'
      export const createBillTitle='Nueva Factura'
      export const cashRegisterTitle='Arqueos de caja'
      export const newCashRegisterTitle='Nuevo arqueo'
      export const reportsTitle="Reportes"
      export const clientsTitle="Clientes"
      export const ordersTitle="Pedidos"
      export const usersTitle="Usuarios"
      export const purchasesTitle='Órdenes de compra'
      export const newPurchaseTitle='Nueva compra'
      export const remissionTitle='Remisiones'
      export const newRemissionTitle='Nueva remisión'
      export const homeTitle="Inicio"
      export const billingTitle='Facturación'
      export const passwordRecoveryTitle='Recuperar Contraseña'
      export const createBillingTitle='Nueva Factura'
      export const servicesTitle='Servicios'
      export const settingsTitle='Ajustes'
      //DEFAULT INPUT VALUES
      export const maxLengthText=50
      export const minLengthText=1
      export const maxLengthNumber=900000000
      export const minLengthNumber=1
      
      
