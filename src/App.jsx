import './App.css'
import Button from './components/Button.jsx'
import Navbar from './components/Navbar.jsx'
import ItemListContainer from './components/ItemListContainer.jsx' // Importa el componente

function App() {
  return (
    <>
      <Navbar />
      <ItemListContainer texto="Bienvenido a la tienda del Bicho" /> {/* Renderiza el texto como prop */}
      <Button text={'Siuuuuuu'} />
      <Button text={'Siuuuuuu x2'} />
    </>
    )
}

export default App
