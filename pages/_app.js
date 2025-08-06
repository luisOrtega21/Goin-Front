import "../config/firebase.config";
import "../public/fonts/stylesheet.css";
import "../styles/globals.css";
import { CustomAlert } from "../components/Alerts/Alert";
import { AuthUserProvider } from "../context/AuthUserContext";
import { QueryClientProvider, QueryClient } from "react-query";
import { ReactQueryDevtools } from 'react-query/devtools'

import "react-responsive-modal/styles.css";
import PrivateRoute from "../components/PrivateRoute/PrivateRoute";

const defaultQueryFn = async ({ queryKey }) => {
  const response = await fetch(`http://localhost:3001${queryKey}`);
  const data = await response.json();
  return data;
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: defaultQueryFn,
    },
  },
});

const App = ({ Component, pageProps }) => {
  const protectedRoutes = [
    "/home",
    "/orders",
    "/create-billing",
    "/billing",
    "/cashRegister",
    '/createCashRegister',
    "/reports",
    "/clients",
    "/selectCompany",
    "/administration/services",
    "/administration/users",
    "/administration/ingredients",
    "/administration/categories",
    "/administration/products",
    "/administration/promotions",
    "/administration/tables",
    "/administration/providers",
    "/administration/purchases",
    "/administration/newPurchase",
    "/administration/remission",
    "/administration/newRemission",
    "/administration/companySettings",
  ];

  return (
    <QueryClientProvider client={queryClient}>
             <ReactQueryDevtools initialIsOpen={false} />

      <AuthUserProvider>
        <PrivateRoute protectedRoutes={protectedRoutes}>
          <CustomAlert />
          <Component {...pageProps} />
        </PrivateRoute>
      </AuthUserProvider>
    </QueryClientProvider>
  );
};

export default App;
