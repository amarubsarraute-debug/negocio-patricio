import { useApp } from '../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Target, FolderKanban, FileText, ListTodo,
  TrendingUp, Users, Package, Filter, Globe, DollarSign,
  BookOpen, Cog, RefreshCw, UserCircle, Upload
} from 'lucide-react';

export default function Sidebar() {
  const { currentRole, setCurrentRole, resetData } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const amaruLinks = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Target, label: 'Objetivos', path: '/objetivos' },
    { icon: FolderKanban, label: 'Proyectos', path: '/proyectos' },
    { icon: FileText, label: 'Contenido', path: '/contenido' },
    { icon: Upload, label: 'Material Crudo', path: '/material-crudo' },
    { icon: ListTodo, label: 'Tareas', path: '/tareas' },
    { icon: TrendingUp, label: 'Ventas', path: '/ventas' },
    { icon: Users, label: 'Clientes', path: '/clientes' },
    { icon: Package, label: 'Producto', path: '/producto' },
    { icon: Filter, label: 'Embudo', path: '/embudo' },
    { icon: Globe, label: 'Ecosistema', path: '/ecosistema' },
    { icon: DollarSign, label: 'Finanzas', path: '/finanzas' },
    { icon: BookOpen, label: 'Biblioteca', path: '/biblioteca' },
    { icon: Cog, label: 'SOPs', path: '/sops' },
  ];

  const patricioLinks = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/patricio' },
    { icon: ListTodo, label: 'Mis Tareas', path: '/patricio/tareas' },
    { icon: FileText, label: 'Contenido', path: '/patricio/contenido' },
    { icon: Upload, label: 'Subir Material', path: '/patricio/material-crudo' },
    { icon: DollarSign, label: 'Finanzas', path: '/patricio/finanzas' },
  ];

  const links = currentRole === 'amaru' ? amaruLinks : patricioLinks;

  return (
    <div className="fixed top-0 left-0 w-60 h-screen bg-surface-dark text-white flex flex-col z-50">
      <div className="p-5 border-b border-white/10">
        <h1 className="text-lg font-bold tracking-tight">NEGOCIO PATRICIO</h1>
        <p className="text-xs text-white/50 mt-1">Centro de mando</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-3">
        {links.map(link => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <button key={link.path} onClick={() => navigate(link.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition mb-0.5 ${isActive ? 'bg-brand text-white font-medium' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
              <Icon size={18} />{link.label}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10">
        <button onClick={() => { const newRole = currentRole === 'amaru' ? 'patricio' : 'amaru'; setCurrentRole(newRole); navigate(newRole === 'amaru' ? '/' : '/patricio'); }}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 transition">
          <UserCircle size={18} />{currentRole === 'amaru' ? 'Cambiar a Patricio' : 'Cambiar a Amaru'}
        </button>
        <button onClick={resetData}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/40 hover:bg-white/10 hover:text-white/70 transition">
          <RefreshCw size={14} /> Resetear datos
        </button>
      </div>
    </div>
  );
}
