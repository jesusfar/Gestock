import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, X, Check } from 'lucide-react';
import Modal from './Modal';
import { useStock } from '../context/StockContext';

export default function PlanificadorForm({ isOpen, onClose }) {
    const { state, dispatch } = useStock();
    const [form, setForm] = useState({
        nombre: '',
        ubicacion: '',
        fecha: '',
        operario: '',
        articulosSeleccionados: [],
    });

    const operarios = state.usuarios.filter((u) => u.rol === 'Operario');

    const articulosFiltrados = form.ubicacion
        ? state.articulos.filter((a) => a.ubicacion === form.ubicacion)
        : state.articulos;

    const toggleArticulo = (id) => {
        setForm((prev) => ({
            ...prev,
            articulosSeleccionados: prev.articulosSeleccionados.includes(id)
                ? prev.articulosSeleccionados.filter((a) => a !== id)
                : [...prev.articulosSeleccionados, id],
        }));
    };

    const selectAll = () => {
        const allIds = articulosFiltrados.map((a) => a.id);
        setForm((prev) => ({ ...prev, articulosSeleccionados: allIds }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.articulosSeleccionados.length === 0) return;

        dispatch({
            type: 'ADD_PLANIFICADOR',
            payload: {
                nombre: form.nombre,
                ubicacion: form.ubicacion,
                fecha: form.fecha,
                operario: form.operario,
                articulos: form.articulosSeleccionados,
                creador: state.user?.nombre || 'Sistema',
            },
        });

        setForm({ nombre: '', ubicacion: '', fecha: '', operario: '', articulosSeleccionados: [] });
        onClose();
    };

    const inputClass =
        'w-full px-4 py-2.5 rounded-xl bg-[#0f1117] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all';
    const labelClass = 'block text-sm font-medium text-gray-300 mb-1.5';

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Crear Nuevo Inventario" maxWidth="max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className={labelClass}>Nombre del Inventario</label>
                    <input
                        type="text"
                        required
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        placeholder="Ej: Inventario General Q1 2026"
                        className={inputClass}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Ubicación</label>
                        <select
                            required
                            value={form.ubicacion}
                            onChange={(e) =>
                                setForm({ ...form, ubicacion: e.target.value, articulosSeleccionados: [] })
                            }
                            className={inputClass}
                        >
                            <option value="">Seleccionar ubicación</option>
                            {state.ubicaciones
                                .filter((u) => u.estado === 'Activo')
                                .map((u) => (
                                    <option key={u.id} value={u.nombre}>{u.nombre}</option>
                                ))}
                        </select>
                    </div>
                    <div>
                        <label className={labelClass}>Fecha Programada</label>
                        <input
                            type="date"
                            required
                            value={form.fecha}
                            onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                            className={inputClass}
                        />
                    </div>
                </div>

                <div>
                    <label className={labelClass}>Operario Responsable</label>
                    <select
                        required
                        value={form.operario}
                        onChange={(e) => setForm({ ...form, operario: e.target.value })}
                        className={inputClass}
                    >
                        <option value="">Seleccionar operario</option>
                        {operarios.map((op) => (
                            <option key={op.username} value={op.nombre}>{op.nombre}</option>
                        ))}
                    </select>
                </div>

                {/* Artículos Selection */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className={labelClass}>
                            Artículos a contar ({form.articulosSeleccionados.length} seleccionados)
                        </label>
                        <button
                            type="button"
                            onClick={selectAll}
                            className="text-xs text-purple-400 hover:text-purple-300 cursor-pointer"
                        >
                            Seleccionar todos
                        </button>
                    </div>
                    <div className="max-h-48 overflow-y-auto rounded-xl border border-white/10 bg-[#0f1117] divide-y divide-white/5">
                        {articulosFiltrados.length === 0 ? (
                            <p className="text-sm text-gray-500 text-center py-4">
                                {form.ubicacion ? 'No hay artículos en esta ubicación' : 'Seleccioná una ubicación primero'}
                            </p>
                        ) : (
                            articulosFiltrados.map((art) => {
                                const selected = form.articulosSeleccionados.includes(art.id);
                                return (
                                    <div
                                        key={art.id}
                                        onClick={() => toggleArticulo(art.id)}
                                        className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${selected ? 'bg-purple-500/10' : 'hover:bg-white/[0.02]'
                                            }`}
                                    >
                                        <div
                                            className={`flex items-center justify-center w-5 h-5 rounded border transition-colors ${selected
                                                ? 'bg-purple-500 border-purple-500'
                                                : 'border-white/20'
                                                }`}
                                        >
                                            {selected && <Check size={12} className="text-white" />}
                                        </div>
                                        <span className="text-xs text-purple-400 font-mono">{art.id}</span>
                                        <span className="text-sm text-white flex-1">{art.descripcion}</span>
                                        <span className="text-xs text-gray-500">Stock: {art.stock}</span>
                                    </div>
                                );
                            })
                        )}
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
                        disabled={form.articulosSeleccionados.length === 0}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-sm text-white font-medium shadow-lg shadow-purple-500/25 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                        <Save size={16} />
                        Crear Inventario
                    </motion.button>
                </div>
            </form>
        </Modal>
    );
}
