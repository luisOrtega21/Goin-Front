import Button from '../../Button/Button'
import ContainerWidget from '../ContainerWidget'

const CashOpening = () => {
  

  if(true) return "loading..."

  return (
    <ContainerWidget title="Apertura Caja">
      <input type="text" className="text-center py-2 w-4/6 mb-4" placeholder="Cantidad inicial" />
      <Button>
        Guardar
      </Button>
    </ContainerWidget>
  )
}

export default CashOpening
