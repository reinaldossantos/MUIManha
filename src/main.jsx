import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import FormCadastro from './FormCadastro.jsx'
import FormConfiguracoes from './FormConfiguracoes.jsx'
import FormPreferencias from './FormPreferencias.jsx'
import Quantidade from './Quantidade.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Quantidade />
    <FormCadastro />
    <FormConfiguracoes />
    <FormPreferencias />
  </StrictMode>,
)
