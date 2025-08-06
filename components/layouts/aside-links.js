import HomeIcon from '@material-ui/icons/Home';
import AssessmentIcon from '@material-ui/icons/Assessment';
import AssignmentIndIcon from '@material-ui/icons/AssignmentInd';
import CategoryRoundedIcon from '@material-ui/icons/CategoryRounded';
import LocalDiningIcon from '@material-ui/icons/LocalDining';
import Table from '@material-ui/icons/TableChartSharp'

import PendingActionsIcon from '@mui/icons-material/PendingActions';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PostAddIcon from '@mui/icons-material/PostAdd';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import NetworkCheckIcon from '@mui/icons-material/NetworkCheck';
import CallMadeIcon from '@mui/icons-material/CallMade';
import SettingsIcon from '@mui/icons-material/Settings';


export const AsideLinks = [
  {
    title: 'Inicio',
    path: '/home',
    icon: <HomeIcon fontSize="large" style={{ color: "#fff" }} />,
  },
  {
    title: 'Pedidos',
    path: '/orders',
    icon: <PendingActionsIcon fontSize="large" style={{ color: "#fff" }} />
  },
  {
    title: 'Facturación',
    path: '/billing',
    icon: <PointOfSaleIcon fontSize="large" style={{ color: "#fff" }}/>,
  },
  {
    title: 'Arqueos',
    path: '/cashRegister',
    icon: <ReceiptIcon fontSize="large" style={{ color: "#fff" }}/>,
  },
  {
    title: 'Administración',
    path: '/orders',
    icon: <AdminPanelSettingsIcon fontSize="large" style={{ color: "#fff" }} />,
    subLinks: [
      { path: "/administration/services", icon: <NetworkCheckIcon fontSize="small" style={{ color: "#fff" }} />, name: "Servicios" },
      { path: "/administration/users", icon: <AccountCircleIcon fontSize="small" style={{ color: "#fff" }} />, name: "Usuarios" },
      { path: "/administration/ingredients", icon: <LocalDiningIcon fontSize="small" style={{ color: "#fff" }} />, name: "Ingredientes" },
      { path: "/administration/categories", icon: <CategoryRoundedIcon fontSize="small" style={{ color: "#fff" }} />, name: "Categorías de Productos" },
      { path: "/administration/products", icon: <PostAddIcon fontSize="small" style={{ color: "#fff" }} />, name: "Productos" },
      { path: "/administration/promotions", icon: <LocalOfferIcon fontSize="small" style={{ color: "#fff" }} />, name: "Promociones" },
      { path: "/administration/tables", icon: <Table fontSize="small" style={{ color: "#fff" }} />, name: "Mesas" },
      { path: "/administration/providers", icon: <ContactPageIcon fontSize="small" style={{ color: "#fff" }} />, name: "Proveedores" },
      { path: "/administration/purchases", icon: <AddShoppingCartIcon fontSize="small" style={{ color: "#fff" }} />, name: "Compras" },
      { path: "/administration/remission", icon: <CallMadeIcon fontSize="small" style={{ color: "#fff" }} />, name: "Remisiones" },
      { path: "/administration/companySettings", icon: <SettingsIcon fontSize="small" style={{ color: "#fff" }} />, name: "Ajustes" },
    ].sort((a,b)=>a.name.localeCompare(b.name))
  },
  {
    title: 'Reportes',
    path: '/reports',
    icon: <AssessmentIcon fontSize="large" style={{ color: "#fff" }} />,
  },

  {
    title: ' Clientes ',
    path: '/clients',
    icon: <AssignmentIndIcon fontSize="large" style={{ color: "#fff" }} />,
  },
]