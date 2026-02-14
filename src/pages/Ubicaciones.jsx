import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Package, ArrowUpRight, Wrench, Plus, Pencil, Trash2 } from 'lucide-react';
import { useStock } from '../context/StockContext';
import UbicacionForm from '../components/UbicacionForm';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
    },
};

const typeColors = {
    principal: { border: 'border-purple-500/30', accent: 'from-purple-500 to-fuchsia-600', badge: 'bg-purple-500/10 text-purple-400' },
    sucursal: { border: 'border-cyan-500/30', accent: 'from-cyan-500 to-blue-600', badge: 'bg-cyan-500/10 text-cyan-400' },
    deposito: { border: 'border-amber-500/30', accent: 'from-amber-500 to-orange-600', badge: 'bg-amber-500/10 text-amber-400' },
};

export default function Ubicaciones() {
    const { state, dispatch } = useStock();
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);

    const handleEdit = (loc) => {
        setEditItem(loc);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        dispatch({ type: 'DELETE_UBICACION', payload: id });
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditItem(null);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Ubicaciones</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        Depósitos y sucursales del sistema ({state.ubicaciones.length} ubicaciones)
                    </p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-sm text-white font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow cursor-pointer"
                >
                    <Plus size={16} />
                    Nueva Ubicación
                </motion.button>
            </div>

            {/* Location Cards */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
            >
                {state.ubicaciones.map((loc) => {
                    const colors = typeColors[loc.tipo] || typeColors.deposito;
                    return (
                        <motion.div
                            key={loc.id}
                            variants={cardVariants}
                            whileHover={{ y: -6, scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            className={`relative overflow-hidden rounded-2xl border ${colors.border} bg-[#1a1d2e] p-6 group`}
                        >
                            {/* Top gradient bar */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.accent}`} />

                            {/* Action buttons */}
                            <div className="absolute top-4 right-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <motion.button
                                    whileHover={{ scale: 1.15 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleEdit(loc)}
                                    className="p-1.5 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-colors cursor-pointer"
                                >
                                    <Pencil size={14} />
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.15 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleDelete(loc.id)}
                                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                                >
                                    <Trash2 size={14} />
                                </motion.button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-white">{loc.nombre}</h3>
                                    <div className="flex items-center gap-1.5 mt-1">
                                        <MapPin size={13} className="text-gray-500" />
                                        <p className="text-xs text-gray-400">{loc.direccion}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {loc.estado === 'Activo' ? (
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-xs font-medium text-emerald-400">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                            Activo
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 text-xs font-medium text-amber-400">
                                            <Wrench size={12} />
                                            {loc.estado}
                                        </span>
                                    )}
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${colors.badge}`}>
                                        {loc.tipo.charAt(0).toUpperCase() + loc.tipo.slice(1)}
                                    </span>
                                </div>

                                <div className="flex items-center gap-6 pt-2 border-t border-white/5">
                                    <div className="flex items-center gap-2">
                                        <Package size={14} className="text-gray-500" />
                                        <div>
                                            <p className="text-lg font-bold text-white">{loc.items}</p>
                                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Artículos</p>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        {(() => {
                                            const pct = loc.capacidadMaxima > 0 ? Math.round((loc.items / loc.capacidadMaxima) * 100) : 0;
                                            return (
                                                <>
                                                    <div className="flex items-center justify-between mb-1.5">
                                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                                                            Capacidad ({loc.items}/{loc.capacidadMaxima})
                                                        </p>
                                                        <p className="text-xs font-semibold text-white">{pct}%</p>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${pct}%` }}
                                                            transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                                                            className={`h-full rounded-full bg-gradient-to-r ${colors.accent}`}
                                                        />
                                                    </div>
                                                </>
                                            );
                                        })()}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Form Modal */}
            <UbicacionForm isOpen={showForm} onClose={handleCloseForm} editItem={editItem} />
        </div>
    );
}
