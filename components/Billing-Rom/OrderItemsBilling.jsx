import React, { useState, useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { capitalize } from "../../utils/commonFunctions";
import currencyFormatter from "../../utils/formats/currencies/col";

const OrderItemsBilling = ({ orders }) => {
  useEffect(() => {}, [orders]);

  let renderComponent;

  if (orders.length > 0) {
    renderComponent = orders.map((order) => {
      if (order !== undefined) {
        const items = order.orderItems.map((item, i) => {
          return (
            <TableCell
              style={{
                border: "unset",
                fontSize: "small",
                minWidth: 200,
                textAlign: "left",
              }}
              key={i}
            >
              {capitalize(item.products?.name)}
            </TableCell>
          );
        });

        const quantity = order.orderItems.map((item, i) => {
          return (
            <TableCell style={{ border: "unset" }} key={i + 2}>
              {item.products?.quantity}
            </TableCell>
          );
        });
        const unitValue = order.orderItems.map((item, i) => {
          return (
            <TableCell style={{ border: "unset" }} key={i + 4}>
              {currencyFormatter.format(item.products?.salePrice)}
            </TableCell>
          );
        });

        return (
          <TableRow className="orderItemsBillingTr border" key={order.order.id}>
            
            <TableCell style={{ border: "unset" }}>
              <div className="flex flex-col items-center ">
                <h1 key={order.order.id} className="text-center">
                  {order.order.tableNumber}
                </h1>
              </div>
            </TableCell>
            <div className="flex flex-col items-center ">{items}</div>
            <div className="flex flex-col items-center ">{quantity}</div>
            <div className="flex flex-col items-center ">{unitValue}</div>
            <div className="flex flex-col items-center ">
              <TableCell style={{ border: "unset" }}>
            {currencyFormatter.format(order.order.total)}
              </TableCell>
            </div>
          </TableRow>
        );
      } else {
        return (
          <tr className="text center flex flex-row justify-center items-center h-16">
            <td>Sin resultados.</td>
          </tr>
        );
      }
    });
  } else {
    renderComponent = (
      <tr className="text center flex flex-row justify-center items-center h-16">
        <td>Sin resultados.</td>
      </tr>
    );
  }

  return (
    <>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 600 }} aria-label="simple table">
          <TableHead>
            <TableRow className="grid grid-cols-5 ">
              <TableCell
                className="text-center"
                style={{ textAlign: "center" }}
              >
                Mesa
              </TableCell>
              <TableCell
                className="text-center"
                style={{ textAlign: "center" }}
              >
                Productos
              </TableCell>
              <TableCell
                className="text-center"
                style={{ textAlign: "center" }}
              >
                Cantidad
              </TableCell>
              <TableCell
                className="text-center"
                style={{ textAlign: "center" }}
              >
                Valor unitario
              </TableCell>
              <TableCell
                className="text-center"
                style={{ textAlign: "center" }}
              >
                Total
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>{renderComponent}</TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default OrderItemsBilling;
