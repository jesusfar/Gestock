import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, X } from 'lucide-react';
import Modal from './Modal';
import { useStock } from '../context/StockContext';

const tipos = [
    { value: 'principal', label: 'Principal' },
    { value: 'sucursal', label: 'Sucursal' },
    { value: 'deposito', label: 'Depósito' },
];

const estados = ['Activo', 'Mantenimiento', 'Inactivo'];

const emptyForm = {
    nombre: '',
    direccion: '',
    tipo: 'deposito',
    estado: 'Activo',
    capacidadMaxima: '',
    items: 0,
};

export default function UbicacionForm({ isOpen, onClose, editItem = null }) {
    const { dispatch } = useStock();
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        if (editItem) {
            setForm({
                nombre: editItem.nombre,
                direccion: editItem.direccion,
                tipo: editItem.tipo,
                estado: editItem.estado,
                capacidadMaxima: String(editItem.capacidadMaxima),
                items: editItem.items,
            });
        } else {
            setForm(emptyForm);
        }
    }, [editItem, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            nombre: form.nombre,
            direccion: form.direccion,
            tipo: form.tipo,
            estado: form.estado,
            capacidadMaxima: parseInt(form.capacidadMaxima) || 0,
            items: form.items || 0,
        };

        if (editItem) {
            dispatch({ type: 'UPDATE_UBICACION', payload: { ...data, id: editItem.id } });
        } else {
            dispatch({ type: 'ADD_UBICACION', payload: data });
        }
        onClose();
    };

    const inputClass =
        'w-full px-4 py-2.5 rounded-xl bg-[#0f1117] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all';
    const labelClass = 'block text-sm font-medium text-gray-300 mb-1.5';

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={editItem ? 'Editar Ubicación' : 'Nueva Ubicación'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className={labelClass}>Nombre</label>
                    <input
                        type="text"
                        required
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        placeholder="Ej: Sucursal Mendoza"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className={labelClass}>Dirección</label>
                    <input
                        type="text"
                        required
                        value={form.direccion}
                        onChange={(e) => setForm({ ...form, direccion: e.target.value })}
                        placeholder="Ej: Av. San Martín 500, Mendoza"
                        className={inputClass}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Tipo</label>
                        <select
                            value={form.tipo}
                            onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                            className={inputClass}
                        >
                            {tipos.map((t) => (
                                <option key={t.value} value={t.value}>{t.label}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Estado</label>
                        <select
                            value={form.estado}
                            onChange={(e) => setForm({ ...form, estado: e.target.value })}
                            className={inputClass}
                        >
                            {estados.map((e) => (
                                <option key={e} value={e}>{e}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className={labelClass}>Capacidad Máxima (artículos)</label>
                    <input
                        type="number"
                        required
                        min="1"
                        value={form.capacidadMaxima}
                        onChange={(e) => setForm({ ...form, capacidadMaxima: e.target.value })}
                        placeholder="Ej: 500"
                        className={inputClass}
                    />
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
                        {editItem ? 'Guardar Cambios' : 'Crear Ubicación'}
                    </motion.button>
                </div>
            </form>
        </Modal>
    );
}
