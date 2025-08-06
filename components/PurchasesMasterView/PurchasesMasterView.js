import * as React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import {
  capitalize,
  sortFromHigestToLower,
  sum,
} from "../../utils/commonFunctions";
import TablePagination from "@mui/material/TablePagination";
import CircularProgress from "@mui/material/CircularProgress";
import currencyFormatter from "../../utils/formats/currencies/col";
import { formatValue } from "react-currency-input-field";
import useIngredients from "../../repositories/useIngredients";
import { useEffect } from "react";
import { AsyncScheduler } from "rxjs/internal/scheduler/AsyncScheduler";
import Tooltip from "@material-ui/core/Tooltip";
import PrintIcon from "@mui/icons-material/Print";
import MenuItem from "@mui/material/MenuItem";
import Modal from "react-responsive-modal";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  PDFViewer,
} from "@react-pdf/renderer";

const valueFormatter = (row) => {
  const valueFormatted = new Date(row?.date);

  return new Intl.DateTimeFormat("es-CO", {
    timeStyle: "medium",
    dateStyle: "short",
  }).format(valueFormatted);
};
const getPaymentMethod = (row) => {
  let paymentMethod = [];

  row.paymentMediums.map((paymentMedium) => {
    if (paymentMedium.type === 0) {
      paymentMethod.push("Efectivo");
    }
    if (paymentMedium.type === 1) {
      paymentMethod.push("Debito");
    }
    if (paymentMedium.type === 2) {
      paymentMethod.push("Credito");
    }
  });

  if (
    (paymentMethod.includes("Efectivo") &&
      paymentMethod.includes("Credito")) ||
    (paymentMethod.includes("Efectivo") && paymentMethod.includes("Debito"))
  ) {
    return "Mixto";
  } else if (paymentMethod.includes("Efectivo")) {
    return "Efectivo";
  } else {
    return "Credito/Debito";
  }
};

function PdfPurchase({ row,totalPurchase }) {
  return (
    <div className="w-full h-full	">
      <PDFViewer showToolbar={true} className="h-full	 w-full">
        <Document>
          <Page size="A4" style={{display:'flex',
          
          alignItems:'center',
        
          }}>
            <View style={{display:'flex',
          justifyContent:'center',
          alignItems:'center',
          borderBottom:'1',
          borderBottomStyle:'dotted',
         width:'70%',
          }}>
              <Text style={{textAlign:'center',marginTop:10}}>Orden de compra Nº{row.number}</Text>
              <Text style={{textAlign:'left',marginTop:10}}>Fecha: {valueFormatter(row)}</Text>
              <Text style={{textAlign:'left',marginTop:10}}>Metodo de pago: {getPaymentMethod(row)}</Text>
              <Text style={{textAlign:'left',marginTop:10 ,marginBottom:10}}>Estado:  {row.isPaid ? "Pagado" : "A pagar"}</Text>
            </View>
            <View style={{display:'flex',
          justifyContent:'center',
          alignItems:'center',
          borderBottom:'1',
          borderBottomStyle:'dotted',
          width:'70%',
          
          }}>
              <Text style={{textAlign:'center',marginTop:10,marginBottom:10}}>Ingredientes:</Text>
           
            </View>
            <View>
              
            </View>
            {row.purchaseItems?.map((historyRow) => (
                    <View key={historyRow.id} style={{display:'flex',flexDirection:'row',
                    justifyContent:'space-around',marginTop:5,marginBottom:5}}>
                     <View style={{display:'flex',flexDirection:'row',
                    justifyContent:'space-between',width:'70%'}}>
                      <View style={{display:'flex',flexDirection:'row',
                    }}>
                      <View style={{width:30}}>
                      <Text >
                      {formatValue({
                          value: historyRow?.quantity?.toString(),
                          groupSeparator: ".",
                          decimalSeparator: ",",
                          fixedDecimalLength: 2,
                        })}

                        
                      </Text>
                      </View>
                  <View>
                  <Text styles={{textAlign:'left'}}>
                    x

                        
                      </Text>
                  </View>
                     
                      </View>
                      
                      <View>
                      <Text styles={{textAlign:'left'}}>
                      {capitalize(historyRow.name)}
                        
                      </Text>
                      </View>
                     
                      <Text styles={{textAlign:'left'}}>
                      {currencyFormatter.format(historyRow.unitCost)}
                      </Text>
                     </View>
                     
                    
                      
                    </View>
                  ))}
                   <View style={{display:'flex',
                   flexDirection:'row',
          justifyContent:'space-between',
          alignItems:'center',
          borderTop:'1',
          borderTopStyle:'dotted',
          borderBottom:'1',
          borderBottomStyle:'dotted',
          width:'70%'
          }}>
              <Text style={{textAlign:'center',marginTop:10,marginBottom:10}}>Total:</Text>
              <Text style={{textAlign:'center',marginTop:10,marginBottom:10}}> {totalPurchase.length > 0
            ? currencyFormatter.format(sum(totalPurchase))
            : "$0"}</Text>
            </View>
          </Page>
        </Document>
      </PDFViewer>
    </div>
  );
}

function Row(props) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(false);

  let totalPurchase = [];
  row.purchaseItems.map((ingredient) =>
    totalPurchase.push(ingredient.unitCost * ingredient.quantity)
  );

 
  const handlePrint = (row) => {
   
    setOpenModal(true);
  };
  {
    /*const getPaymentMethod = (row) => {
   
  if(row?.paymentMediums[0]?.cash?.length >0 && row?.paymentMediums[0]?.credits?.length >0  || row?.paymentMediums[0]?.cash?.length >0 && row?.paymentMediums[0]?.debits?.length >0 ){
    return "Mixto"
  }else if (row?.paymentMediums[0]?.cash?.length >0){
return 'Efectivo'
  }else{
    return 'Credito/Debito'
  }
  
}*/
  }
  const styles = StyleSheet.create({
    page: {
      flexDirection: "row",
      backgroundColor: "#E4E4E4",
    },
    section: {
      margin: 10,
      padding: 10,
      flexGrow: 1,
    },
  });

  return (
    <React.Fragment>
      <TableRow className="purchasesTr">
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row" align="center">
          {row.number}
        </TableCell>
        <TableCell component="th" scope="row" align="center">
          {row.isPaid ? "Pagado" : "A pagar"}
        </TableCell>
        <TableCell component="th" scope="row" align="center">
          {valueFormatter(row)}
        </TableCell>

        <TableCell component="th" scope="row" align="center">
          {getPaymentMethod(row)}
        </TableCell>
        <TableCell component="th" scope="row" align="center">
          {totalPurchase.length > 0
            ? currencyFormatter.format(sum(totalPurchase))
            : "$0"}
        </TableCell>
        <TableCell component="th" scope="row" align="center">
          <Tooltip title="Imprimir" style={{ display: "block" }} arrow>
            <MenuItem
              className="flex items-center justify-center"
              onClick={() => {
                //window.open(params.row.pdfUrl)
                handlePrint(row);
              }}
            >
              <PrintIcon className={"text-blue-400"} />
            </MenuItem>
          </Tooltip>
        </TableCell>
      </TableRow>
      <TableRow className="purchasesTr">
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Productos:
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow className="purchasesTr">
                    <TableCell>Ingrediente</TableCell>

                    <TableCell align="right">Cantidad</TableCell>
                    <TableCell align="right">Costo Unitario</TableCell>
                    <TableCell align="right">Valor Total ($)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.purchaseItems?.map((historyRow) => (
                    <TableRow key={historyRow.id} className="purchasesTr">
                      <TableCell component="th" scope="row" className="p-4">
                        {capitalize(historyRow.name)}
                      </TableCell>
                      <TableCell align="right">
                        {formatValue({
                          value: historyRow?.quantity?.toString(),
                          groupSeparator: ".",
                          decimalSeparator: ",",
                          fixedDecimalLength: 2,
                        })}
                      </TableCell>
                      <TableCell align="right">
                        {currencyFormatter.format(historyRow.unitCost)}
                      </TableCell>
                      <TableCell align="right">
                        {currencyFormatter.format(
                          historyRow.quantity * historyRow.unitCost
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        center
        closeIcon={<></>}
        classNames={{
          modal: "w-screen h-5/6	",
        }}
      >
        <PdfPurchase row={row} totalPurchase={totalPurchase}></PdfPurchase>
      </Modal>
    </React.Fragment>
  );
}

export default function PurchasesMasterView(props) {
  sortFromHigestToLower(props.rows);

  const { getIngredientById, ingredientByIdData } = useIngredients();
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [rowsData, setRowsData] = React.useState([]);

  const fetchData = async () => {
    const tablesWithProducts = await Promise.all(
      props.rows?.map(async (purchase) => {
        const items = await Promise.all(
          purchase?.purchaseItems?.map(async (ingredient) => {
            if (ingredient?.ingredientId !== null) {
              const ing = await getIngredientById(ingredient?.ingredientId);
              if (ing) {
                const name = ing?.name;
                return { ...ingredient, name };
              }
              {
                return { ...ingredient };
              }
            } else {
              return;
            }
          })
        );
        purchase.purchaseItems = items;

        return { ...purchase };
      })
    ).then((res) => res);
    return tablesWithProducts;
  };

  useEffect(() => {
    fetchData().then((data) => setRowsData(data));
  }, [props]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const styles = {
    root: {
      padding: "25px",
    },
  };
  return (
    <Paper sx={{ width: "100%", overflow: "hidden" }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table aria-label="collapsible table">
          <TableHead id="bg-goin">
            <TableRow className="purchasesTr">
              <TableCell
                className="text-white"
                style={{
                  color: "white",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  paddingLeft: "unset",
                  paddingRight: "unset",
                }}
              >
                <div className="flex">
                  {" "}
                  <p className="w-full text-center">Ingredientes</p>
                  <div className="border-r-2 border-gray-100 h-6"></div>
                </div>
              </TableCell>
              <TableCell
                className="text-white"
                style={{
                  color: "white",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  paddingLeft: "unset",
                  paddingRight: "unset",
                }}
              >
                <div className="flex">
                  {" "}
                  <p className="w-full text-center">Número de compra</p>
                  <div className="border-r-2 border-gray-100 h-6"></div>
                </div>
              </TableCell>
              <TableCell
                className="text-white"
                style={{
                  color: "white",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  paddingLeft: "unset",
                  paddingRight: "unset",
                }}
              >
                <div className="flex">
                  {" "}
                  <p className="w-full text-center">Estado</p>
                  <div className="border-r-2 border-gray-100 h-6"></div>
                </div>
              </TableCell>
              <TableCell
                className="text-white"
                style={{
                  color: "white",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  paddingLeft: "unset",
                  paddingRight: "unset",
                }}
              >
                <div className="flex">
                  {" "}
                  <p className="w-full text-center">Fecha de compra</p>
                  <div className="border-r-2 border-gray-100 h-6"></div>
                </div>
              </TableCell>
              <TableCell
                className="text-white"
                style={{
                  color: "white",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  paddingLeft: "unset",
                  paddingRight: "unset",
                }}
              >
                <div className="flex">
                  {" "}
                  <p className="w-full text-center">Metodo de pago</p>
                  <div className="border-r-2 border-gray-100 h-6"></div>
                </div>
              </TableCell>
              <TableCell
                className="text-white"
                style={{
                  color: "white",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  paddingLeft: "unset",
                  paddingRight: "unset",
                }}
              >
                <div className="flex">
                  {" "}
                  <p className="w-full text-center">Valor de compra</p>
                  <div className="border-r-2 border-gray-100 h-6"></div>
                </div>
              </TableCell>
              <TableCell
                className="text-white"
                style={{
                  color: "white",
                  paddingTop: "16px",
                  paddingBottom: "16px",
                  paddingLeft: "unset",
                  paddingRight: "unset",
                }}
              >
                <div className="flex">
                  {" "}
                  <p className="w-full text-center">Acciones</p>
                </div>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {props.isLoading
              ? null
              : rowsData
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => <Row key={row.id} row={row} />)}
          </TableBody>
        </Table>
      </TableContainer>
      {props.isLoading ? (
        <div className="w-full h-full flex items-center justify-center p-8">
          <CircularProgress />
        </div>
      ) : null}
      {!rowsData.length > 0 && !props.isLoading ? (
        <div className="flex flex-row justify-center items-center p-8">
          <p className="text-center">Sin resultados.</p>
        </div>
      ) : null}

      <div className="w-full border-b">
        {" "}
        <TablePagination
          rowsPerPageOptions={[5, 10, 20]}
          labelRowsPerPage="Registros por página"
          classes={{ root: styles.root }}
          component="div"
          count={props.rows?.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelDisplayedRows={({ from, to, count }) => {
            return "" + from + "-" + to + " de " + count;
          }}
        ></TablePagination>
      </div>
    </Paper>
  );
}
