import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Header from '../src/Header.jsx'
import Section from '../src/Section.jsx'
import '../CSS/header.css'
import '../CSS/section.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Section />
    <Section /> 
    <Section />
  </StrictMode>,
)
