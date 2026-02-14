import { motion } from 'framer-motion';
import { BarChart3, Package, MapPin, AlertTriangle, TrendingUp, Download } from 'lucide-react';
import { useStock } from '../context/StockContext';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08 },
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

export default function Reportes() {
    const { state } = useStock();

    // Stock por categoría
    const stockPorCategoria = state.articulos.reduce((acc, art) => {
        acc[art.categoria] = (acc[art.categoria] || 0) + art.stock;
        return acc;
    }, {});

    // Stock por ubicación
    const stockPorUbicacion = state.articulos.reduce((acc, art) => {
        const ub = art.ubicacion || 'Sin asignar';
        acc[ub] = (acc[ub] || 0) + art.stock;
        return acc;
    }, {});

    // Artículos con stock bajo (<50)
    const stockBajo = state.articulos.filter((a) => a.stock < 50);

    // Total stock
    const totalStock = state.articulos.reduce((sum, a) => sum + a.stock, 0);

    // Valor total
    const valorTotal = state.articulos.reduce((sum, a) => sum + a.precio * a.stock, 0);

    const formatPrice = (price) =>
        new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

    const categoriaColors = {
        Ferretería: '#3b82f6',
        Electricidad: '#f59e0b',
        Construcción: '#f97316',
        Pinturería: '#a855f7',
        Herramientas: '#10b981',
        Plomería: '#06b6d4',
    };

    const maxCategoriaStock = Math.max(...Object.values(stockPorCategoria));

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Reportes</h1>
                    <p className="text-sm text-gray-400 mt-1">Resumen de existencias y análisis de stock</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 text-sm text-gray-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                    <Download size={16} />
                    Exportar Reporte
                </motion.button>
            </div>

            {/* Summary Cards */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-4 gap-4"
            >
                <motion.div variants={cardVariants} className="rounded-2xl border border-white/5 bg-[#1a1d2e] p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-xl bg-purple-500/10">
                            <Package size={18} className="text-purple-400" />
                        </div>
                        <span className="text-sm text-gray-400">Total Artículos</span>
                    </div>
                    <p className="text-2xl font-bold text-white">{state.articulos.length}</p>
                </motion.div>

                <motion.div variants={cardVariants} className="rounded-2xl border border-white/5 bg-[#1a1d2e] p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-xl bg-cyan-500/10">
                            <TrendingUp size={18} className="text-cyan-400" />
                        </div>
                        <span className="text-sm text-gray-400">Unidades en Stock</span>
                    </div>
                    <p className="text-2xl font-bold text-white">{totalStock.toLocaleString()}</p>
                </motion.div>

                <motion.div variants={cardVariants} className="rounded-2xl border border-white/5 bg-[#1a1d2e] p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-xl bg-emerald-500/10">
                            <BarChart3 size={18} className="text-emerald-400" />
                        </div>
                        <span className="text-sm text-gray-400">Valor Total</span>
                    </div>
                    <p className="text-2xl font-bold text-white">{formatPrice(valorTotal)}</p>
                </motion.div>

                <motion.div variants={cardVariants} className="rounded-2xl border border-white/5 bg-[#1a1d2e] p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-xl bg-red-500/10">
                            <AlertTriangle size={18} className="text-red-400" />
                        </div>
                        <span className="text-sm text-gray-400">Stock Bajo</span>
                    </div>
                    <p className="text-2xl font-bold text-white">{stockBajo.length}</p>
                </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Stock por Categoría - Bar chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="rounded-2xl border border-white/5 bg-[#1a1d2e] p-6"
                >
                    <h3 className="text-sm font-semibold text-white mb-4">Stock por Categoría</h3>
                    <div className="space-y-3">
                        {Object.entries(stockPorCategoria)
                            .sort((a, b) => b[1] - a[1])
                            .map(([cat, qty]) => (
                                <div key={cat} className="space-y-1.5">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-300">{cat}</span>
                                        <span className="text-white font-medium">{qty.toLocaleString()}</span>
                                    </div>
                                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(qty / maxCategoriaStock) * 100}%` }}
                                            transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: categoriaColors[cat] || '#6366f1' }}
                                        />
                                    </div>
                                </div>
                            ))}
                    </div>
                </motion.div>

                {/* Stock por Ubicación */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="rounded-2xl border border-white/5 bg-[#1a1d2e] p-6"
                >
                    <h3 className="text-sm font-semibold text-white mb-4">Stock por Ubicación</h3>
                    <div className="space-y-3">
                        {Object.entries(stockPorUbicacion)
                            .sort((a, b) => b[1] - a[1])
                            .map(([ub, qty]) => (
                                <div key={ub} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                                    <div className="flex items-center gap-2">
                                        <MapPin size={14} className="text-gray-500" />
                                        <span className="text-sm text-gray-300">{ub}</span>
                                    </div>
                                    <span className="text-sm text-white font-medium">{qty.toLocaleString()} uds.</span>
                                </div>
                            ))}
                    </div>
                </motion.div>
            </div>

            {/* Stock Bajo Table */}
            {stockBajo.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-2xl border border-red-500/20 bg-[#1a1d2e] overflow-hidden"
                >
                    <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5">
                        <AlertTriangle size={16} className="text-red-400" />
                        <h3 className="text-sm font-semibold text-white">Artículos con Stock Bajo (&lt;50 unidades)</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/5">
                                    <th className="text-left text-xs font-semibold text-gray-400 uppercase px-6 py-3">ID</th>
                                    <th className="text-left text-xs font-semibold text-gray-400 uppercase px-6 py-3">Descripción</th>
                                    <th className="text-left text-xs font-semibold text-gray-400 uppercase px-6 py-3">Ubicación</th>
                                    <th className="text-right text-xs font-semibold text-gray-400 uppercase px-6 py-3">Stock</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stockBajo.map((art) => (
                                    <tr key={art.id} className="border-b border-white/[0.03]">
                                        <td className="px-6 py-3">
                                            <span className="text-sm text-purple-400 font-mono">{art.id}</span>
                                        </td>
                                        <td className="px-6 py-3 text-sm text-white">{art.descripcion}</td>
                                        <td className="px-6 py-3 text-sm text-gray-400">{art.ubicacion || '—'}</td>
                                        <td className="px-6 py-3 text-right">
                                            <span className="text-sm font-bold text-red-400">{art.stock}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
