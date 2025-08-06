import { useState } from 'react'
import Modal from 'react-responsive-modal'
import OrderProducts from './OrderProducts';
import SearchProducts from './SearchProducts';


function NewOrder({ name, children, className, showOrder, updateTables, marginTop = "11%" }) {
    const [open, setOpen] = useState(false);

    const onOpenModal = () => {
        if (!showOrder || updateTables) return;
        setOpen(true);
    };
    const onCloseModal = () => setOpen(false);

    const [orderedProducts, setOrderedProducts] = useState([])

    return (
        <div>
            <div onClick={onOpenModal} className={className}>
                {children}
            </div>
            <Modal
                open={open}
                onClose={onCloseModal}
                animationDuration={100}
                styles={{ modal: { padding: 0, margin: 0, marginTop } }}
                classNames={{
                    modal: "w-screen"
                }}
            >
                <h2 className="ml-4 mt-2" >Añadir orden en Mesa {name}</h2>
                <SearchProducts setOrderedProducts={setOrderedProducts} />
                <OrderProducts orderedProducts={orderedProducts} />
            </Modal>
        </div>
    );
}

export default NewOrder
