import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    ClipboardList,
    Plus,
    Play,
    Calendar,
    MapPin,
    CheckCircle2,
    Clock,
    AlertTriangle,
    Trash2,
    User,
} from 'lucide-react';
import { useStock } from '../context/StockContext';
import PlanificadorForm from '../components/PlanificadorForm';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
    },
};

const statusConfig = {
    Pendiente: {
        icon: Clock,
        color: 'text-amber-400',
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/20',
    },
    Completado: {
        icon: CheckCircle2,
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20',
    },
};

export default function Planificador() {
    const { state, dispatch } = useStock();
    const [showForm, setShowForm] = useState(false);
    const isAdmin = state.user?.rol === 'Administrador';

    const handleEjecutar = (id) => {
        dispatch({ type: 'EJECUTAR_PLANIFICADOR', payload: id });
    };

    const handleDelete = (id) => {
        dispatch({ type: 'DELETE_PLANIFICADOR', payload: id });
    };

    const pendientes = state.planificadores.filter((p) => p.estado === 'Pendiente');
    const completados = state.planificadores.filter((p) => p.estado === 'Completado');

    if (state.planificadores.length === 0) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Planificador</h1>
                        <p className="text-sm text-gray-400 mt-1">Gestión de inventarios y conteos programados</p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-[#1a1d2e] py-24 px-6"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                        className="relative mb-8"
                    >
                        <motion.div
                            animate={{
                                boxShadow: [
                                    '0 0 0 0 rgba(99, 102, 241, 0.2)',
                                    '0 0 0 20px rgba(99, 102, 241, 0)',
                                    '0 0 0 0 rgba(99, 102, 241, 0)',
                                ],
                            }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            className="flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500/20 to-fuchsia-500/10 border border-purple-500/20"
                        >
                            <ClipboardList size={40} className="text-purple-400" />
                        </motion.div>
                    </motion.div>

                    <h2 className="text-xl font-semibold text-white mb-2">No hay inventarios programados</h2>
                    <p className="text-sm text-gray-400 text-center max-w-md mb-8">
                        {isAdmin
                            ? 'Creá tu primer inventario para comenzar a planificar conteos de stock en tus depósitos y sucursales.'
                            : 'Aún no se te asignó ningún inventario. Contactá al administrador.'}
                    </p>

                    {isAdmin && (
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -15px rgba(99, 102, 241, 0.4)' }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setShowForm(true)}
                            className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-white font-semibold shadow-xl shadow-purple-500/25 transition-shadow cursor-pointer"
                        >
                            <Plus size={20} />
                            Crear Nuevo Inventario
                        </motion.button>
                    )}
                </motion.div>

                {isAdmin && <PlanificadorForm isOpen={showForm} onClose={() => setShowForm(false)} />}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Planificador</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        {state.planificadores.length} inventarios · {pendientes.length} pendientes
                    </p>
                </div>
                {isAdmin && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowForm(true)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-sm text-white font-medium shadow-lg shadow-purple-500/25 cursor-pointer"
                    >
                        <Plus size={16} />
                        Nuevo Inventario
                    </motion.button>
                )}
            </div>

            {/* Pendientes */}
            {pendientes.length > 0 && (
                <div>
                    <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Pendientes</h2>
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                    >
                        {pendientes.map((plan) => {
                            const cfg = statusConfig[plan.estado];
                            const StatusIcon = cfg.icon;
                            return (
                                <motion.div
                                    key={plan.id}
                                    variants={cardVariants}
                                    whileHover={{ y: -4 }}
                                    className={`relative rounded-2xl border ${cfg.border} bg-[#1a1d2e] p-5 group`}
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <span className="text-xs text-purple-400 font-mono">{plan.id}</span>
                                                <h3 className="text-base font-semibold text-white mt-0.5">{plan.nombre}</h3>
                                            </div>
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${cfg.bg} text-xs font-medium ${cfg.color}`}>
                                                <StatusIcon size={12} />
                                                {plan.estado}
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 text-xs text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <MapPin size={12} />
                                                <span>{plan.ubicacion}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar size={12} />
                                                <span>{plan.fecha}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <User size={12} />
                                                <span>{plan.creador}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <ClipboardList size={12} />
                                                <span>{plan.articulos.length} artículos</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleEjecutar(plan.id)}
                                                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-medium hover:bg-emerald-500/20 transition-colors cursor-pointer"
                                            >
                                                <Play size={14} />
                                                Ejecutar Conteo
                                            </motion.button>
                                            {isAdmin && (
                                                <motion.button
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => handleDelete(plan.id)}
                                                    className="p-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                                                >
                                                    <Trash2 size={14} />
                                                </motion.button>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            )}

            {/* Completados */}
            {completados.length > 0 && (
                <div>
                    <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Completados</h2>
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
                    >
                        {completados.map((plan) => {
                            const cfg = statusConfig[plan.estado];
                            const StatusIcon = cfg.icon;
                            return (
                                <motion.div
                                    key={plan.id}
                                    variants={cardVariants}
                                    className={`relative rounded-2xl border ${cfg.border} bg-[#1a1d2e] p-5`}
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <span className="text-xs text-purple-400 font-mono">{plan.id}</span>
                                                <h3 className="text-base font-semibold text-white mt-0.5">{plan.nombre}</h3>
                                            </div>
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${cfg.bg} text-xs font-medium ${cfg.color}`}>
                                                <StatusIcon size={12} />
                                                {plan.estado}
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 text-xs text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <MapPin size={12} />
                                                <span>{plan.ubicacion}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Calendar size={12} />
                                                <span>Ejecutado: {plan.resultados?.fecha_ejecucion}</span>
                                            </div>
                                        </div>

                                        {plan.resultados && (
                                            <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                                                <div className="text-center">
                                                    <p className="text-lg font-bold text-white">{plan.resultados.contados}</p>
                                                    <p className="text-[10px] text-gray-500 uppercase">Contados</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className={`text-lg font-bold ${plan.resultados.diferencias > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                                        {plan.resultados.diferencias}
                                                    </p>
                                                    <p className="text-[10px] text-gray-500 uppercase">Diferencias</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            )}

            {isAdmin && <PlanificadorForm isOpen={showForm} onClose={() => setShowForm(false)} />}
        </div>
    );
}
