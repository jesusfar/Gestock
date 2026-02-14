import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, X, Eye, EyeOff } from 'lucide-react';
import Modal from './Modal';
import { useStock } from '../context/StockContext';

export default function UsuarioForm({ isOpen, onClose, editData }) {
    const { state, dispatch } = useStock();
    const [form, setForm] = useState(
        editData
            ? { username: editData.username, nombre: editData.nombre, password: '', rol: editData.rol }
            : { username: '', nombre: '', password: '', rol: 'Operario' }
    );
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (editData) {
            dispatch({
                type: 'UPDATE_USUARIO',
                payload: {
                    originalUsername: editData.username,
                    data: {
                        username: form.username,
                        nombre: form.nombre,
                        password: form.password || editData.password,
                        rol: form.rol,
                    },
                },
            });
        } else {
            // Check duplicate username
            if (state.usuarios.some((u) => u.username === form.username)) {
                setError('El nombre de usuario ya existe');
                return;
            }
            if (!form.password) {
                setError('La contraseña es obligatoria');
                return;
            }
            dispatch({
                type: 'ADD_USUARIO',
                payload: {
                    username: form.username,
                    nombre: form.nombre,
                    password: form.password,
                    rol: form.rol,
                },
            });
        }

        onClose();
    };

    const inputClass =
        'w-full px-4 py-2.5 rounded-xl bg-[#0f1117] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all';
    const labelClass = 'block text-sm font-medium text-gray-300 mb-1.5';

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={editData ? 'Editar Usuario' : 'Nuevo Usuario'} maxWidth="max-w-md">
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
                        <p className="text-sm text-red-400">{error}</p>
                    </div>
                )}

                <div>
                    <label className={labelClass}>Nombre Completo</label>
                    <input
                        type="text"
                        required
                        value={form.nombre}
                        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                        placeholder="Ej: Juan Pérez"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className={labelClass}>Usuario</label>
                    <input
                        type="text"
                        required
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                        placeholder="Ej: jperez"
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className={labelClass}>
                        Contraseña {editData && <span className="text-gray-500">(dejar vacío para mantener)</span>}
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            required={!editData}
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            placeholder={editData ? '••••••' : 'Contraseña'}
                            className={`${inputClass} pr-12`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer"
                        >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                </div>

                <div>
                    <label className={labelClass}>Rol</label>
                    <select
                        required
                        value={form.rol}
                        onChange={(e) => setForm({ ...form, rol: e.target.value })}
                        className={inputClass}
                    >
                        <option value="Administrador">Administrador</option>
                        <option value="Operario">Operario</option>
                    </select>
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
                        {editData ? 'Guardar Cambios' : 'Crear Usuario'}
                    </motion.button>
                </div>
            </form>
        </Modal>
    );
}
