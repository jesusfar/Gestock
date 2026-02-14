import { motion } from 'framer-motion';
import { Package, Warehouse, ClipboardList, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { useStock } from '../context/StockContext';
import { actividadReciente } from '../data/mockData';

const iconMap = { Package, Warehouse, ClipboardList };

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};

export default function Dashboard() {
    const { state } = useStock();

    const kpis = [
        { title: 'Total de Artículos', value: state.articulos.length.toLocaleString(), change: '+12%', changeType: 'positive', icon: 'Package', color: '#a855f7' },
        { title: 'Almacenes Activos', value: String(state.ubicaciones.filter(u => u.estado === 'Activo').length), change: '+1', changeType: 'positive', icon: 'Warehouse', color: '#22c55e' },
        { title: 'Inventarios Pendientes', value: String(state.planificadores.filter(p => p.estado === 'Pendiente').length), change: '-2', changeType: 'negative', icon: 'ClipboardList', color: '#d946ef' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-sm text-gray-400 mt-1">Resumen general del sistema de stock</p>
            </div>

            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {kpis.map((kpi, idx) => {
                    const Icon = iconMap[kpi.icon] || Package;
                    return (
                        <motion.div key={idx} variants={cardVariants} whileHover={{ y: -4, scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#151528] p-6 group cursor-default">
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(400px at 50% 50%, ${kpi.color}15, transparent 70%)` }} />
                            <div className="relative flex items-start justify-between">
                                <div className="space-y-3">
                                    <p className="text-sm font-medium text-gray-400">{kpi.title}</p>
                                    <p className="text-3xl font-bold text-white tracking-tight">{kpi.value}</p>
                                    <div className="flex items-center gap-1.5">
                                        {kpi.changeType === 'positive' ? <TrendingUp size={14} className="text-emerald-400" /> : <TrendingDown size={14} className="text-red-400" />}
                                        <span className={`text-xs font-semibold ${kpi.changeType === 'positive' ? 'text-emerald-400' : 'text-red-400'}`}>{kpi.change}</span>
                                        <span className="text-xs text-gray-500">vs mes anterior</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-center w-12 h-12 rounded-xl" style={{ backgroundColor: `${kpi.color}15` }}>
                                    <Icon size={24} style={{ color: kpi.color }} />
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="rounded-2xl border border-white/5 bg-[#1a1d2e] overflow-hidden">
                <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5">
                    <Activity size={18} className="text-purple-400" />
                    <h2 className="text-sm font-semibold text-white">Actividad Reciente</h2>
                </div>
                <div className="divide-y divide-white/5">
                    {actividadReciente.map((item, i) => (
                        <motion.div key={item.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.08 }} className="flex items-center justify-between px-6 py-3.5 hover:bg-white/[0.02] transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-purple-500" />
                                <div>
                                    <p className="text-sm text-white font-medium">{item.accion}</p>
                                    <p className="text-xs text-gray-500">{item.ubicacion}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-400">{item.usuario}</p>
                                <p className="text-xs text-gray-500">{item.fecha}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
