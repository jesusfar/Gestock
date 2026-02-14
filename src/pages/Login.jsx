import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Boxes, Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useStock } from '../context/StockContext';
import { usuarios } from '../data/mockData';

function Starfield() {
    const stars = useMemo(() => {
        const layers = [];
        // Layer 1: small dim stars
        for (let i = 0; i < 60; i++) {
            layers.push({
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.4 + 0.1,
                duration: Math.random() * 40 + 30,
                delay: Math.random() * -40,
            });
        }
        // Layer 2: medium stars
        for (let i = 0; i < 25; i++) {
            layers.push({
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 2 + 1.5,
                opacity: Math.random() * 0.5 + 0.3,
                duration: Math.random() * 30 + 20,
                delay: Math.random() * -30,
            });
        }
        // Layer 3: bright accent stars
        for (let i = 0; i < 8; i++) {
            layers.push({
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 2.5 + 2,
                opacity: Math.random() * 0.4 + 0.5,
                duration: Math.random() * 25 + 15,
                delay: Math.random() * -20,
                glow: true,
            });
        }
        return layers;
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <style>{`
                @keyframes starDrift {
                    0% { transform: translateY(0) translateX(0); opacity: var(--star-opacity); }
                    50% { opacity: calc(var(--star-opacity) * 0.4); }
                    100% { transform: translateY(-100vh) translateX(20px); opacity: var(--star-opacity); }
                }
                @keyframes starTwinkle {
                    0%, 100% { opacity: var(--star-opacity); }
                    50% { opacity: calc(var(--star-opacity) * 0.2); }
                }
            `}</style>
            {stars.map((star, i) => (
                <div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        '--star-opacity': star.opacity,
                        backgroundColor: star.glow ? 'rgba(192, 132, 252, 0.9)' : 'rgba(255, 255, 255, 0.9)',
                        boxShadow: star.glow
                            ? `0 0 ${star.size * 3}px rgba(192, 132, 252, 0.6)`
                            : `0 0 ${star.size}px rgba(255, 255, 255, 0.3)`,
                        animation: `starDrift ${star.duration}s linear ${star.delay}s infinite, starTwinkle ${Math.random() * 4 + 2}s ease-in-out ${star.delay}s infinite`,
                    }}
                />
            ))}
        </div>
    );
}

export default function Login() {
    const { dispatch } = useStock();
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const user = usuarios.find(
            (u) => u.username === form.username && u.password === form.password
        );

        if (user) {
            dispatch({
                type: 'LOGIN',
                payload: { username: user.username, nombre: user.nombre, rol: user.rol },
            });
            navigate('/');
        } else {
            setError('Usuario o contraseña incorrectos');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0b0b1a] px-4 relative overflow-hidden">
            {/* Animated Starfield */}
            <Starfield />

            {/* Background Gradient Orbs */}
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="w-full max-w-md"
            >
                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                        className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 mb-4 shadow-xl shadow-purple-500/25"
                    >
                        <Boxes size={32} className="text-white" />
                    </motion.div>
                    <h1 className="text-2xl font-bold text-white">Gestock</h1>
                    <p className="text-sm text-gray-400 mt-1">Sistema de Control de Stock</p>
                </div>

                {/* Form Card */}
                <div className="relative z-10 rounded-2xl border border-purple-500/10 bg-[#151528] p-8 shadow-2xl shadow-black/20">
                    <h2 className="text-lg font-semibold text-white mb-1">Iniciar Sesión</h2>
                    <p className="text-sm text-gray-400 mb-6">Ingresá tus credenciales para acceder</p>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 px-4 py-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/20"
                        >
                            <AlertCircle size={16} className="text-red-400 shrink-0" />
                            <p className="text-sm text-red-400">{error}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5">Usuario</label>
                            <div className="relative">
                                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    required
                                    value={form.username}
                                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                                    placeholder="admin"
                                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0f1117] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5">Contraseña</label>
                            <div className="relative">
                                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    placeholder="••••••"
                                    className="w-full pl-11 pr-12 py-3 rounded-xl bg-[#0f1117] border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-500/40 transition-all"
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

                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-600 text-sm text-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow cursor-pointer"
                        >
                            Ingresar
                        </motion.button>
                    </form>

                    <div className="mt-6 pt-4 border-t border-white/5">
                        <p className="text-xs text-gray-500 text-center">
                            Demo: <span className="text-gray-400">admin / admin123</span> · <span className="text-gray-400">operario / op123</span>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
