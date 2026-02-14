import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard, Package, MapPin, ClipboardList, BarChart3,
    ChevronLeft, ChevronRight, Boxes, LogOut, User, Users,
} from 'lucide-react';
import { useStock } from '../context/StockContext';

const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/articulos', label: 'Artículos', icon: Package, adminOnly: true },
    { to: '/ubicaciones', label: 'Ubicaciones', icon: MapPin, adminOnly: true },
    { to: '/planificador', label: 'Planificador', icon: ClipboardList },
    { to: '/reportes', label: 'Reportes', icon: BarChart3, adminOnly: true },
    { to: '/usuarios', label: 'Usuarios', icon: Users, adminOnly: true },
];

export default function Sidebar({ collapsed, setCollapsed }) {
    const { state, dispatch } = useStock();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch({ type: 'LOGOUT' });
        navigate('/login');
    };

    return (
        <motion.aside
            initial={false}
            animate={{ width: collapsed ? 72 : 260 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="relative flex flex-col h-screen bg-[#0e0e1f] border-r border-purple-500/10 overflow-hidden z-50"
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 h-16 border-b border-purple-500/10">
                <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-600 shrink-0"
                >
                    <Boxes size={22} className="text-white" />
                </motion.div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="text-sm font-bold tracking-wide text-white whitespace-nowrap">
                            Gestock
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-2 space-y-1">
                {navItems.filter(item => !item.adminOnly || state.user?.rol === 'Administrador').map((item) => (
                    <NavLink key={item.to} to={item.to} end={item.to === '/'} className="block">
                        {({ isActive }) => (
                            <motion.div
                                whileHover={{ x: 4 }} whileTap={{ scale: 0.97 }}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors duration-200 group relative ${isActive ? 'bg-gradient-to-r from-purple-500/20 to-fuchsia-500/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                            >
                                {isActive && (
                                    <motion.div layoutId="activeIndicator" className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-purple-500" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                                )}
                                <item.icon size={20} className="shrink-0" />
                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -5 }} transition={{ duration: 0.15 }} className="text-sm font-medium whitespace-nowrap">
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* User Info + Logout */}
            {state.user && (
                <div className="px-2 pb-2 border-t border-purple-500/10 pt-2">
                    <div className="flex items-center gap-3 px-3 py-2">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-500/20 shrink-0">
                            <User size={16} className="text-purple-400" />
                        </div>
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
                                    <p className="text-xs font-medium text-white truncate">{state.user.nombre}</p>
                                    <p className="text-[10px] text-gray-500">{state.user.rol}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        onClick={handleLogout}
                        className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                    >
                        <LogOut size={16} />
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs font-medium">
                                    Cerrar Sesión
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>
            )}

            {/* Collapse Toggle */}
            <div className="px-2 pb-4">
                <motion.button
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => setCollapsed(!collapsed)}
                    className="flex items-center justify-center w-full py-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                    {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="ml-2 text-xs font-medium">
                                Colapsar
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>
        </motion.aside>
    );
}
