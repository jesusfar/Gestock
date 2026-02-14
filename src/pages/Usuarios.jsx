import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    Plus,
    Pencil,
    Trash2,
    Shield,
    Wrench,
    Search,
    AlertTriangle,
} from 'lucide-react';
import { useStock } from '../context/StockContext';
import UsuarioForm from '../components/UsuarioForm';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.06 },
    },
};

const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
};

const rolConfig = {
    Administrador: {
        icon: Shield,
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
    },
    Operario: {
        icon: Wrench,
        color: 'text-sky-400',
        bg: 'bg-sky-500/10',
    },
};

export default function Usuarios() {
    const { state, dispatch } = useStock();
    const [showForm, setShowForm] = useState(false);
    const [editData, setEditData] = useState(null);
    const [search, setSearch] = useState('');
    const [confirmDelete, setConfirmDelete] = useState(null);

    const filtered = state.usuarios.filter(
        (u) =>
            u.nombre.toLowerCase().includes(search.toLowerCase()) ||
            u.username.toLowerCase().includes(search.toLowerCase()) ||
            u.rol.toLowerCase().includes(search.toLowerCase())
    );

    const handleEdit = (usuario) => {
        setEditData(usuario);
        setShowForm(true);
    };

    const handleDelete = (username) => {
        // Don't allow deleting yourself
        if (username === state.user?.username) return;
        dispatch({ type: 'DELETE_USUARIO', payload: username });
        setConfirmDelete(null);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditData(null);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white">Usuarios</h1>
                    <p className="text-sm text-gray-400 mt-1">
                        {state.usuarios.length} usuarios registrados
                    </p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-sm text-white font-medium shadow-lg shadow-purple-500/25 cursor-pointer"
                >
                    <Plus size={16} />
                    Nuevo Usuario
                </motion.button>
            </div>

            {/* Search */}
            <div className="relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por nombre, usuario o rol..."
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#151528] border border-white/5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all"
                />
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-white/5 bg-[#151528] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="text-left text-xs font-medium text-gray-400 px-6 py-4 uppercase tracking-wider">Usuario</th>
                                <th className="text-left text-xs font-medium text-gray-400 px-6 py-4 uppercase tracking-wider">Nombre</th>
                                <th className="text-left text-xs font-medium text-gray-400 px-6 py-4 uppercase tracking-wider">Rol</th>
                                <th className="text-right text-xs font-medium text-gray-400 px-6 py-4 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <motion.tbody
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {filtered.map((usuario) => {
                                const cfg = rolConfig[usuario.rol] || rolConfig.Operario;
                                const RolIcon = cfg.icon;
                                const isSelf = usuario.username === state.user?.username;

                                return (
                                    <motion.tr
                                        key={usuario.username}
                                        variants={rowVariants}
                                        className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-purple-400 font-mono">@{usuario.username}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`flex items-center justify-center w-8 h-8 rounded-lg ${cfg.bg}`}>
                                                    <RolIcon size={14} className={cfg.color} />
                                                </div>
                                                <span className="text-sm text-white font-medium">{usuario.nombre}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${cfg.bg} text-xs font-medium ${cfg.color}`}>
                                                {usuario.rol}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <motion.button
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => handleEdit(usuario)}
                                                    className="p-2 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-500/10 transition-colors cursor-pointer"
                                                    title="Editar"
                                                >
                                                    <Pencil size={14} />
                                                </motion.button>

                                                {!isSelf && (
                                                    <>
                                                        {confirmDelete === usuario.username ? (
                                                            <div className="flex items-center gap-1">
                                                                <motion.button
                                                                    initial={{ scale: 0 }}
                                                                    animate={{ scale: 1 }}
                                                                    whileTap={{ scale: 0.9 }}
                                                                    onClick={() => handleDelete(usuario.username)}
                                                                    className="px-2 py-1 rounded-lg bg-red-500/20 text-red-400 text-xs font-medium hover:bg-red-500/30 transition-colors cursor-pointer"
                                                                >
                                                                    Confirmar
                                                                </motion.button>
                                                                <motion.button
                                                                    initial={{ scale: 0 }}
                                                                    animate={{ scale: 1 }}
                                                                    whileTap={{ scale: 0.9 }}
                                                                    onClick={() => setConfirmDelete(null)}
                                                                    className="px-2 py-1 rounded-lg bg-white/5 text-gray-400 text-xs hover:bg-white/10 transition-colors cursor-pointer"
                                                                >
                                                                    No
                                                                </motion.button>
                                                            </div>
                                                        ) : (
                                                            <motion.button
                                                                whileHover={{ scale: 1.1 }}
                                                                whileTap={{ scale: 0.9 }}
                                                                onClick={() => setConfirmDelete(usuario.username)}
                                                                className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                                                                title="Eliminar"
                                                            >
                                                                <Trash2 size={14} />
                                                            </motion.button>
                                                        )}
                                                    </>
                                                )}

                                                {isSelf && (
                                                    <span className="text-[10px] text-gray-500 italic px-2">Tú</span>
                                                )}
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </motion.tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16">
                        <AlertTriangle size={32} className="text-gray-600 mb-3" />
                        <p className="text-sm text-gray-500">No se encontraron usuarios</p>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {showForm && (
                    <UsuarioForm
                        key={editData?.username || 'new'}
                        isOpen={showForm}
                        onClose={handleCloseForm}
                        editData={editData}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
