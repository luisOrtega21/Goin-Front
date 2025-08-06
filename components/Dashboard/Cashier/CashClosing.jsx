import Button from '../../Button/Button'
import ContainerWidget from '../ContainerWidget'

const CashClosing = () => {
    return (
        <ContainerWidget title="Cierre de caja">
            <p className=" py-3 pb-4">$5000</p>
            <Button>
                Cerrar Caja
            </Button>
        </ContainerWidget >
    )
}

export default CashClosing
