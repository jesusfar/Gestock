import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import Modal from './Modal';
import { useStock } from '../context/StockContext';
import { categorias } from '../data/mockData';

const emptyForm = {
    descripcion: '',
    categoria: 'Ferretería',
    precio: '',
    stock: '',
    ubicacion: '',
};

export default function ArticuloForm({ isOpen, onClose, editItem = null }) {
    const { state, dispatch } = useStock();
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        if (editItem) {
            setForm({
                descripcion: editItem.descripcion,
                categoria: editItem.categoria,
                precio: String(editItem.precio),
                stock: String(editItem.stock),
                ubicacion: editItem.ubicacion || '',
            });
        } else {
            setForm(emptyForm);
        }
    }, [editItem, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            descripcion: form.descripcion,
            categoria: form.categoria,
            precio: parseFloat(form.precio) || 0,
            stock: parseInt(form.stock) || 0,
            ubicacion: form.ubicacion,
        };

        if (editItem) {
            dispatch({ type: 'UPDATE_ARTICULO', payload: { ...data, id: editItem.id } });
        } else {
            dispatch({ type: 'ADD_ARTICULO', payload: data });
        }
        onClose();
    };

    const inputClass =
        'w-full px-4 py-2.5 rounded-xl bg-[#0f1117] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all';
    const labelClass = 'block text-sm font-medium text-gray-300 mb-1.5';

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={editItem ? 'Editar Artículo' : 'Nuevo Artículo'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className={labelClass}>Descripción</label>
                    <input
                        type="text"
                        required
                        value={form.descripcion}
                        onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                        placeholder="Ej: Tornillo Hexagonal M8x25"
                        className={inputClass}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Categoría</label>
                        <select
                            value={form.categoria}
                            onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                            className={inputClass}
                        >
                            {categorias.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Ubicación</label>
                        <select
                            value={form.ubicacion}
                            onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
                            className={inputClass}
                        >
                            <option value="">Sin asignar</option>
                            {state.ubicaciones.map((u) => (
                                <option key={u.id} value={u.nombre}>{u.nombre}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Precio (ARS)</label>
                        <input
                            type="number"
                            required
                            min="0"
                            step="0.01"
                            value={form.precio}
                            onChange={(e) => setForm({ ...form, precio: e.target.value })}
                            placeholder="0.00"
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Stock Inicial</label>
                        <input
                            type="number"
                            required
                            min="0"
                            value={form.stock}
                            onChange={(e) => setForm({ ...form, stock: e.target.value })}
                            placeholder="0"
                            className={inputClass}
                        />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/5">
                    <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={onClose}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                    >
                        <X size={16} />
                        Cancelar
                    </motion.button>
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-sm text-white font-medium shadow-lg shadow-purple-500/25 cursor-pointer"
                    >
                        <Save size={16} />
                        {editItem ? 'Guardar Cambios' : 'Crear Artículo'}
                    </motion.button>
                </div>
            </form>
        </Modal>
    );
}
