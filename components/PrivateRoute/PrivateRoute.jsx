import { useEffect, useContext } from "react";
import { useRouter } from "next/router";

import { CircularProgress } from "@material-ui/core";
import { useCookie } from "../../hooks/useStorage";
import { AuthUserContext } from "../../context/AuthUserContext";
import useUser from "../../hooks/useUser";

export default function PrivateRoute({ protectedRoutes, children }) {
  const router = useRouter();
  // const { isAuthenticated, isLoading } = useAuth();
  const { isLoading, isAuthenticated } = useContext(AuthUserContext);
  const { isAdmin, isWaiter, isCashier } = useUser();

  const pathIsProtected = protectedRoutes.indexOf(router.pathname) !== -1;
  let pathByRol = isWaiter?[
    "/create-billing",
    "/billing",
    "/cashRegister",
    "/createCashRegister",
    "/reports",
    "/clients",
    "/administration/services",
    "/administration/users",
    "/administration/ingredients",
    "/administration/categories",
    "/administration/products",
    "/administration/promotions",

    "/administration/providers",
    "/administration/purchases",
    "/administration/newPurchase",
    "/administration/remission",
    "/administration/newRemission",
    "/administration/companySettings",
    "/administration/services"
  ]:isCashier?[
   
   
   
    "/administration/services",
    "/administration/users",
    "/administration/ingredients",
    "/administration/categories",
    "/administration/products",
    "/administration/promotions",

    "/administration/providers",
    "/administration/purchases",
    "/administration/remission",
    "/administration/companySettings",
  ]:[];
 const RolNotAccess=pathByRol.indexOf(router.pathname) !== -1;

  useEffect(() => {
    if (!isLoading && !isAuthenticated && pathIsProtected) {
      router.push("/");
    } else {
      if (!isLoading  && RolNotAccess) {
        router.push("/home");
      }
    }
  }, [isAuthenticated, isLoading, pathIsProtected, isWaiter]);

  if ((isLoading || !isAuthenticated) && pathIsProtected) {
    return (
      <div className="h-screen	 w-full flex items-center justify-center">
        <CircularProgress></CircularProgress>
      </div>
    );
  }

  return children;
}
