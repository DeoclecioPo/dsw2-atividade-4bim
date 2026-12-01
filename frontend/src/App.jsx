import { Route, Routes } from 'react-router'
import LayoutCentralizado from './layouts/LayoutCentralizado.jsx'
import LayoutLarguraFixa from './layouts/LayoutLarguraFixa.jsx'
import AssinarNewsletter from './pages/AssinarNewsletter.jsx'
import CadastrarProduto from './pages/CadastrarProduto.jsx'
import Inicio from './pages/Inicio.jsx'
import Produtos from './pages/Produtos.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route element={<LayoutLarguraFixa />}>
        <Route path="/produtos" element={<Produtos />} />
      </Route>
      <Route element={<LayoutCentralizado />}>
        <Route path="/assinar-newsletter" element={<AssinarNewsletter />} />
      </Route>
      <Route element={<LayoutLarguraFixa />}>
        <Route path="/cadastrar-produto" element={<CadastrarProduto />} />
      </Route>
    </Routes>
  )
}
