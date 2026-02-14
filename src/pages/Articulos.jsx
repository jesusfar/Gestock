import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, Filter, Download, Plus, Pencil, Trash2 } from 'lucide-react';
import { useStock } from '../context/StockContext';
import ArticuloForm from '../components/ArticuloForm';

const ITEMS_PER_PAGE = 8;

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.04 },
    },
};

const rowVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
};

export default function Articulos() {
    const { state, dispatch } = useStock();
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);

    const filtered = state.articulos.filter(
        (a) =>
            a.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageData = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

    const formatPrice = (price) =>
        new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(price);

    const getCategoryColor = (cat) => {
        const colors = {
            Ferretería: 'bg-blue-500/10 text-blue-400',
            Electricidad: 'bg-amber-500/10 text-amber-400',
            Construcción: 'bg-orange-500/10 text-orange-400',
            Pinturería: 'bg-purple-500/10 text-purple-400',
            Herramientas: 'bg-emerald-500/10 text-emerald-400',
            Plomería: 'bg-cyan-500/10 text-cyan-400',
        };
        return colors[cat] || 'bg-gray-500/10 text-gray-400';
    };

    const handleEdit = (item) => {
        setEditItem(item);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        dispatch({ type: 'DELETE_ARTICULO', payload: id });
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
                    <h1 className="text-2xl font-bold text-white">Artículos</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        Catálogo de productos ({filtered.length} artículos)
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-sm text-gray-300 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                        <Filter size={16} />
                        Filtros
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-sm text-gray-300 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                        <Download size={16} />
                        Exportar
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowForm(true)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-sm text-white font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow cursor-pointer"
                    >
                        <Plus size={16} />
                        Nuevo Artículo
                    </motion.button>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                    type="text"
                    placeholder="Buscar por ID, descripción o categoría..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#151528] border border-white/5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all"
                />
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-white/5 bg-[#151528] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">ID</th>
                                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Descripción</th>
                                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Categoría</th>
                                <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Ubicación</th>
                                <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Stock</th>
                                <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Precio</th>
                                <th className="text-center text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-4">Acciones</th>
                            </tr>
                        </thead>
                        <motion.tbody
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            key={currentPage}
                        >
                            {pageData.map((item) => (
                                <motion.tr
                                    key={item.id}
                                    variants={rowVariants}
                                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                                    className="border-b border-white/[0.03] transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-purple-400 font-mono font-medium">{item.id}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-white">{item.descripcion}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${getCategoryColor(item.categoria)}`}>
                                            {item.categoria}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-gray-400">{item.ubicacion || '—'}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-sm text-gray-300">{item.stock}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="text-sm text-white font-medium">{formatPrice(item.precio)}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-1">
                                            <motion.button
                                                whileHover={{ scale: 1.15 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => handleEdit(item)}
                                                className="p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-colors cursor-pointer"
                                            >
                                                <Pencil size={15} />
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.15 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => handleDelete(item.id)}
                                                className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                                            >
                                                <Trash2 size={15} />
                                            </motion.button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </motion.tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-white/5">
                    <p className="text-xs text-gray-500">
                        Mostrando {startIdx + 1}-{Math.min(startIdx + ITEMS_PER_PAGE, filtered.length)} de {filtered.length}
                    </p>
                    <div className="flex items-center gap-1">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                            <ChevronLeft size={16} />
                        </motion.button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <motion.button
                                key={page}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setCurrentPage(page)}
                                className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors cursor-pointer ${page === currentPage
                                    ? 'bg-purple-500 text-white'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {page}
                            </motion.button>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                        >
                            <ChevronRight size={16} />
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Form Modal */}
            <ArticuloForm isOpen={showForm} onClose={handleCloseForm} editItem={editItem} />
        </div>
    );
}
