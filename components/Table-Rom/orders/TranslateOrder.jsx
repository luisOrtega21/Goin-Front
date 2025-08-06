import React, { useEffect, useState } from "react";
import Modal from "react-responsive-modal";
import { BASE_URL_ORDERS_SERVICE } from "../../../config/variables";
import { useCookie } from "../../../hooks/useStorage";
import { useOrders } from "../../../repositories/useOrders";
import useTables from "../../../repositories/useTables";

const TranslateOrder = ({
  showTranslate,
  flats,
  setShowTranslate,
  table,
  refetchOrders,
}) => {
  const [flatSelected, setFlatSelected] = useState({ id: 0 });
  const [tableSelected, setTableSelected] = useState({ id: 0 });
  const [orderItems, setOrderItems] = useState([]);
  const [token] = useCookie({ key: "goin-token" });
  const { patchOrder } = useOrders({ id: null });
  const { updateStateTable} = useTables()

  const getProductsInOrderItem = async (orderId) => {
    const response = await fetch(
      `${BASE_URL_ORDERS_SERVICE}/api/Order/${orderId}`,
      {
        method: "GET",
        headers: { Authorization: token },
      }
    );
    const orders = await response.json();
    if (orders) {
      return orders;
    }
  };

  useEffect(() => {
    if (flats?.length > 0) {
      const flatId = localStorage.getItem("goin-flat-selected");
      if (flatId) {
        const flatFound = flats.filter((flat) => flat.id === flatId)[0];

        return; //setFlatSelected({ ...flatFound });
      }
      setFlatSelected(flats[0]);
    }
  }, [flats]);

  useEffect(async () => {
    if (table?.order) {
      const result = await getProductsInOrderItem(table.order.id);
      setOrderItems(result);
    }
  }, [table]);

  const handleChangeFlat = (e) => {
    const currentFlat = e.target.value;
    const flat = flats.filter((flat) => flat.id === currentFlat)[0];

    setFlatSelected(flat);
    setTableSelected({ id: 0 });
  };
  const handleChangeTable = (e) => {
    const currentTable = e.target.value;

    setTableSelected(currentTable);
  };
  const onClose = () => {
    setShowTranslate(false);
  };
  const handleTranslateOrder = async () => {
    const tableOrderExists = flatSelected.tables?.find(
      (table) => table.id === tableSelected
    );
   
    await patchOrder({
      id: table.order?.id,
      total: orderItems.total,
      orderItems: orderItems.orderItems,
      tableId: tableSelected,
      tableHasOrderId:tableOrderExists?.order?.id
    });
    onClose();
    await updateStateTable({ flatId:table.flatId, tableId: table.id, state: "Free" })
    //window.location.reload();
  };

  const tableHasOrder = () => {
    const tableOrderExists = flatSelected.tables?.find(
      (table) => table.id === tableSelected
    );
    if (tableOrderExists?.order) {
      return true;
    }
  };
  const disabledButton = () => {
    if (table.id === tableSelected) {
      return true;
    }
    if (tableSelected.id === 0) {
      return true;
    }
    if (flatSelected.id === 0) {
      return true;
    }
    //if (tableHasOrder()) {
      //return true;
    //}
  };
  return (
    <Modal open={showTranslate} onClose={onClose} center closeIcon={<></>} styles={{modal:{margin:0}}}>
      <div className="w-70 md:w-96">
        <h1 className="text-lg my-2">Transladar orden:</h1>
        <div className="flex flex-row items-center justify-around">
          <select
            value={flatSelected.id}
            onChange={handleChangeFlat}
            className="border focus:outline-none px-4 py-1 rounded-md cursor-pointer dark:bg-gray-900"
          >
            <option value={0} disabled>
              Seleccionar piso
            </option>
            {flats?.map((flat) => {
              return (
                <option key={flat.id} value={flat.id}>
                  Piso {flat.number}
                </option>
              );
            })}
          </select>
          <select
            value={tableSelected.id}
            onChange={handleChangeTable}
            className="border focus:outline-none px-4 py-1 rounded-md cursor-pointer dark:bg-gray-900"
          >
            <option value={0} disabled>
              Seleccionar mesa
            </option>
            {flatSelected.tables
              ?.sort((a, b) => a.number - b.number)
              .map((table) => {
                return (
                  <option key={table.id} value={table.id}>
                    Mesa {table.number}
                  </option>
                );
              })}
          </select>
        </div>
        {table.id === tableSelected ? (
          <p className="text-red-600 text-sm mt-4 text-center">
            No se puede realizar un translado a la misma mesa.
          </p>
        ) : tableHasOrder() ? (
          <p className="text-red-600 text-sm mt-4 text-center">
            Esta mesa ya tiene una orden.
          </p>
        ) : null}

        <div className="flex flex-row items-center justify-around  md:mt-3  md:flex md:flex-row md:justify-around md:items-center  ">
          <button
            onClick={onClose}
            className="mt-4 rounded-md border border-gray-300 shadow-sm px-4 py-1 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none "
          >
            Cancelar
          </button>
          <button
            onClick={handleTranslateOrder}
            className={
              disabledButton()
                ? "mt-4 pointer-events-none	opacity-50  inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-1 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto "
                : " mt-4rounded-md border border-transparent shadow-sm px-4 py-1 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            }
          >
            Aceptar
          </button>
        </div>
      </div>
    </Modal>
  );
};
export default TranslateOrder;
