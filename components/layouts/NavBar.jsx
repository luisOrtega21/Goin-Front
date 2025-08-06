import { useRouter } from "next/dist/client/router";
import LogOut from "./LogOut";
import Hamburger from "hamburger-react";
import { useContext, useState, useEffect } from "react";
import { AuthUserContext } from "../../context/AuthUserContext";
import { useCookie, useLocalStorage } from "../../hooks/useStorage";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useMutation } from "react-query";
import { BASE_URL_TABLES_SERVICE } from "../../config/variables";
import Modal from 'react-responsive-modal';
import useUser from "../../hooks/useUser";

const routes = {
  "/home": "inicio",
  "/orders": "pedidos",
  "/billing": "facturación",
  "/cashRegister": "Arqueos de caja",
  "/createCashRegister": "Nuevo arqueo",
  "/administration/services": "administración/Servicios",
  "/administration/users": "administración/usuarios",
  "/administration/ingredients": "administración/ingredientes",
  "/administration/categories": "administración/categorías",
  "/administration/products": "administración/productos",
  "/administration/promotions": "administración/Promociones",
  "/administration/tables": "administración/mesas",
  "/administration/providers": "administración/proveedores",
  "/administration/purchases": "administración/Compras",
  "/administration/newPurchase": "administración/Nueva compra",
  "/administration/remission": "administración/Remisiones",
  "/administration/newRemission": "administración/Nueva remisión",
  "/administration/companySettings": "administración/Ajustes",
  "/create-billing": "facturación/nueva",
  "/reports": "reportes",
  "/clients": "clientes",
};

const NavBar = ({ isMobile, openMenuMobile, setOpenMenuMobile }) => {
  const [userName] = useCookie({ key: "goin-userName" });
  const [token] = useCookie({ key: "goin-token" });
  const [companyId] = useCookie({ key: "companyId" });
  const { pathname } = useRouter();
  const pathNavigation = routes[pathname];
const {isAdmin}=useUser()
  const [value, setValue] = useLocalStorage("theme", false);
  const [invisibleBtnActive, setInvisibleBtnActive] = useState(false);
  const [open, setOpen] = useState(false)
  const onOpen = () => { setOpen(true) }
  const onClose = () => { setOpen(false) }
  useEffect(() => {
    //if (value) {
    //document.documentElement.classList.add("dark");
    //} else {
    document.documentElement.classList.remove("dark");
    //}
  }, [value]);

  const handleTheme = () => {
    setValue(!value);
    //window.localStorage.setItem("theme", !darkMode)
    if (value) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };
  const handleInvisibleBtn = async () => {
    setInvisibleBtnActive(!invisibleBtnActive);

    const res = await fetch(
      `${BASE_URL_TABLES_SERVICE}/api/Company/companyId?companyId=${companyId}`,
      {
        method: "PATCH",
        headers: {
          "Content-type": "application/json; charset=UTF-8",
          Authorization: token,
        },
        body: JSON.stringify([
          { path: "/billBreak", op: "replace", value: !invisibleBtnActive },
        ]),
      }
    );
  };
  return (
    <div
      className={` bg-blue-goin text-white flex items-center justify-between px-4 h-10 dark:bg-gray-700	dark:text-gray-300`}
    >
      {isMobile && (
        <div>
          <Hamburger toggled={openMenuMobile} toggle={setOpenMenuMobile} />
        </div>
      )}

      {isMobile ? null : (
        <div>
          <span className="capitalize">{pathNavigation}</span>
        </div>
      )}
      <div className="flex w-48 justify-between items-center">
     {isAdmin?   <button
          onClick={() => handleInvisibleBtn()}
          className={`w-4 h-4  border-0	border-solid	 border-gray-100 rounded shadow ${
            invisibleBtnActive ? "bg-blue-700" : "bg-blue-900"
          } `}
        ></button>:null}
        {<p>Hola {userName}</p>}
        {/*<div onClick={() => handleTheme()} className="cursor-pointer">
          {value ? (
            <LightModeIcon></LightModeIcon>
          ) : (
            <DarkModeIcon></DarkModeIcon>
          )}
          </div>*/}

        <LogOut setOpen={setOpen} />
      </div>
    </div>
  );
};

export default NavBar;
