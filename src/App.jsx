import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Objetivos from './pages/Objetivos';
import Proyectos from './pages/Proyectos';
import Contenido from './pages/Contenido';
import Tareas from './pages/Tareas';
import Ventas from './pages/Ventas';
import Clientes from './pages/Clientes';
import Producto from './pages/Producto';
import Embudo from './pages/Embudo';
import Ecosistema from './pages/Ecosistema';
import Finanzas from './pages/Finanzas';
import Biblioteca from './pages/Biblioteca';
import SOPs from './pages/SOPs';
import VistaPatricio from './pages/VistaPatricio';
import MaterialCrudo from './pages/MaterialCrudo';

function Layout() {
  const { currentRole } = useApp();
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-60 p-6 transition-all duration-200">
        <Routes>
          {currentRole === 'amaru' ? (
            <>
              <Route path="/" element={<Dashboard />} />
              <Route path="/objetivos" element={<Objetivos />} />
              <Route path="/proyectos" element={<Proyectos />} />
              <Route path="/contenido" element={<Contenido />} />
              <Route path="/material-crudo" element={<MaterialCrudo />} />
              <Route path="/tareas" element={<Tareas />} />
              <Route path="/ventas" element={<Ventas />} />
              <Route path="/clientes" element={<Clientes />} />
              <Route path="/producto" element={<Producto />} />
              <Route path="/embudo" element={<Embudo />} />
              <Route path="/ecosistema" element={<Ecosistema />} />
              <Route path="/finanzas" element={<Finanzas />} />
              <Route path="/biblioteca" element={<Biblioteca />} />
              <Route path="/sops" element={<SOPs />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          ) : (
            <>
              <Route path="/patricio" element={<Dashboard />} />
              <Route path="/patricio/tareas" element={<Tareas />} />
              <Route path="/patricio/contenido" element={<Contenido />} />
              <Route path="/patricio/material-crudo" element={<MaterialCrudo />} />
              <Route path="/patricio/finanzas" element={<Finanzas />} />
              <Route path="*" element={<Navigate to="/patricio" />} />
            </>
          )}
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout />
      </AppProvider>
    </BrowserRouter>
  );
}
