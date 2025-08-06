import LogoutIcon from "@mui/icons-material/Logout";
import useAuth from "../../repositories/useAuth";
import Modal from "react-responsive-modal";
import { useState } from "react";
import { useRouter } from "next/router";
const LogOut = () => {
  const { logOut } = useAuth();
  const { push } = useRouter();
  const [open, setOpen] = useState(false);

  const onClose = () => {
    setOpen(false);
  };
  return (
    <>
      <button onClick={() => setOpen(true)}>
        <LogoutIcon fontSize="medium" style={{ color: "#fff" }} />
      </button>
      <Modal
        classNames={{
          modal: "rounded-md p-4",
        }}
        open={open}
        onClose={onClose}
        center
        closeIcon={<></>}
        animationDuration={100}
      >
        <div>
          <h2>¿Deseas cambiar de empresa o prefieres cerrar sesión?</h2>
          <div className=" bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row flex justify-between items-center dark:bg-gray-800">
            <button
              onClick={() => push("/selectCompany")}
              type="button"
              className={
                "w-28 h-12  md:w-40  md:h-10 md:p-2 justify-center rounded-md border border-transparent shadow-sm  bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500   sm:text-sm"
              }
            >
              Cambiar de empresa
            </button>
            <button
              onClick={() => logOut()}
              type="button"
              className="w-28 h-12  md:w-40  md:h-10 md:p-2  justify-center rounded-md border border-gray-300 shadow-sm  bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none    sm:text-sm"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default LogOut;
