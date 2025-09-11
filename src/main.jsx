import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Header from '../src/Header.jsx'
import Section from '../src/Section.jsx'
import Pizza from './assets/Pizza_calabresa.jpg'
import PizzaPortu from './assets/Pizza_portuguesa.jpg';
import FrangoCatu from './assets/Frang_catupiry.jpg';
import '../CSS/header.css'
import '../CSS/section.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />

    <Section 
    title = "Calabresa Verità"
    description = "Pizza de massa fina, calabresa curada, molho italiano e queijo derretido. Sabor autêntico, direto da tradição italiana."
    image = {Pizza}
    />
    

<Section 
    title = "Portuguesa Suprema"
    description = "Portuguesa com toque especial: presunto, ovos, ervilhas, cebola, azeitonas e orégano. Uma explosão de sabores em cada fatia."
    image = {PizzaPortu}
    />

    <Section 
    title = "Frango com Catupiryque"
    description = "Frango desfiado, catupiry cremoso, milho e ervas finas. Uma combinação irresistível que agrada a todos os paladares."
    image = {FrangoCatu}
    />

  </StrictMode>,
)
