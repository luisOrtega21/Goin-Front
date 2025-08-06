import { useState } from 'react'
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Typography from '@material-ui/core/Typography';
import Box from '@material-ui/core/Box';
import Image from 'next/image'
import OrderedProducts from '../Table-Rom/orders/OrderedProducts';

function TabPanel(props) {
    const { children, value, index, ...other } = props;
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box p={3}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.any.isRequired,
    value: PropTypes.any.isRequired,
};

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        backgroundColor: theme.palette.background.paper,
    },
}));

export default function SimpleTabs({ data, productsSearchResults, handleSelectItem, itemsSelected }) {
    const classes = useStyles();
    const [value, setValue] = useState(1);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <div className={classes.root}>
            <AppBar position="relative" color="default">
                {
                    productsSearchResults?.length > 0 ?
                        <ul className="absolute w-full border rounded-md mt-1 mr-5 bg-gray-100">
                            {productsSearchResults.map(product => {
                                return (
                                    <li
                                        key={product.id}
                                        className="cursor-pointer flex justify-between px-2  py-1 hover:bg-gray-200"
                                        onClick={() => handleSelectItem(product)}
                                    >
                                        <div className="">
                                            <h4>{product.name}</h4>
                                            <p className="lowercase text-sm text-gray-500">{product.description}</p>
                                        </div>
                                        <p>${product.salePrice} cop</p>
                                    </li>
                                )
                            })}
                        </ul>
                        :
                        <Tabs value={value} variant="scrollable" scrollButtons="auto" onChange={handleChange} aria-label="scrollable force tabs example">
                            <Tab label="Pedido" {...a11yProps(0)} />
                            {
                                data.map((category, index) => {
                                    return (<Tab key={category.id} label={category.name} {...a11yProps(index + 1)} />)
                                })
                            }
                        </Tabs>
                }
            </AppBar>
            <TabPanel value={value} index={0}>
                <div className="h-96">
                    <OrderedProducts orderedProducts={itemsSelected} />
                </div>
            </TabPanel>
            {
                data.map((category, index) => {
                    return <TabPanel key={category.id + index} value={value} index={index + 1}>
                        <div className="h-96 flex flex-col overflow-y-auto">
                            {
                                category.products.map((product, index) => {
                                    return <div
                                        key={product.id}
                                        className="flex px-1 my-1"
                                    >
                                        <Image src={`/products/${index}.jpg`} width="50px" height="50px" alt="jejej" />
                                        <div className="flex justify-between w-full">
                                            <div
                                                className="ml-5 cursor-pointer"
                                                onClick={() => handleSelectItem(product)}
                                            >
                                                <span>{product.name}</span>
                                                <p className="lowercase text-xs text-gray-500">{product.description}</p>
                                            </div>
                                            <p>${product.salePrice}</p>
                                        </div>
                                    </div>
                                })
                            }
                        </div>
                    </TabPanel>
                })
            }
        </div>

    );
}