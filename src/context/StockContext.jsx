import { createContext, useContext, useReducer } from 'react';
import { articulosIniciales, ubicacionesIniciales, planificadoresIniciales, usuarios } from '../data/mockData';

const StockContext = createContext(null);

const initialState = {
    articulos: articulosIniciales,
    ubicaciones: ubicacionesIniciales,
    planificadores: planificadoresIniciales,
    usuarios: usuarios,
    user: null, // { username, nombre, rol }
    nextArticuloNum: 21,
    nextUbicacionId: 6,
    nextPlanificadorNum: 4,
};

function stockReducer(state, action) {
    switch (action.type) {
        // ---- AUTH ----
        case 'LOGIN':
            return { ...state, user: action.payload };
        case 'LOGOUT':
            return { ...state, user: null };

        // ---- ARTICULOS ----
        case 'ADD_ARTICULO': {
            const num = String(state.nextArticuloNum).padStart(3, '0');
            const nuevo = { ...action.payload, id: `ART-${num}` };
            return {
                ...state,
                articulos: [...state.articulos, nuevo],
                nextArticuloNum: state.nextArticuloNum + 1,
            };
        }
        case 'UPDATE_ARTICULO':
            return {
                ...state,
                articulos: state.articulos.map((a) =>
                    a.id === action.payload.id ? { ...a, ...action.payload } : a
                ),
            };
        case 'DELETE_ARTICULO':
            return {
                ...state,
                articulos: state.articulos.filter((a) => a.id !== action.payload),
            };

        // ---- UBICACIONES ----
        case 'ADD_UBICACION': {
            const nuevo = { ...action.payload, id: state.nextUbicacionId };
            return {
                ...state,
                ubicaciones: [...state.ubicaciones, nuevo],
                nextUbicacionId: state.nextUbicacionId + 1,
            };
        }
        case 'UPDATE_UBICACION':
            return {
                ...state,
                ubicaciones: state.ubicaciones.map((u) =>
                    u.id === action.payload.id ? { ...u, ...action.payload } : u
                ),
            };
        case 'DELETE_UBICACION':
            return {
                ...state,
                ubicaciones: state.ubicaciones.filter((u) => u.id !== action.payload),
            };

        // ---- PLANIFICADORES ----
        case 'ADD_PLANIFICADOR': {
            const num = String(state.nextPlanificadorNum).padStart(3, '0');
            const nuevo = {
                ...action.payload,
                id: `INV-${num}`,
                estado: 'Pendiente',
                resultados: null,
            };
            return {
                ...state,
                planificadores: [...state.planificadores, nuevo],
                nextPlanificadorNum: state.nextPlanificadorNum + 1,
            };
        }
        case 'EJECUTAR_PLANIFICADOR': {
            return {
                ...state,
                planificadores: state.planificadores.map((p) => {
                    if (p.id !== action.payload) return p;
                    // Simulate conteo results
                    const totalArticulos = p.articulos.length;
                    const diferencias = Math.floor(Math.random() * Math.max(1, Math.ceil(totalArticulos / 3)));
                    return {
                        ...p,
                        estado: 'Completado',
                        resultados: {
                            contados: totalArticulos,
                            diferencias,
                            fecha_ejecucion: new Date().toISOString().split('T')[0],
                        },
                    };
                }),
            };
        }
        case 'DELETE_PLANIFICADOR':
            return {
                ...state,
                planificadores: state.planificadores.filter((p) => p.id !== action.payload),
            };

        // ---- USUARIOS ----
        case 'ADD_USUARIO':
            return {
                ...state,
                usuarios: [...state.usuarios, action.payload],
            };
        case 'UPDATE_USUARIO':
            return {
                ...state,
                usuarios: state.usuarios.map((u) =>
                    u.username === action.payload.originalUsername
                        ? { ...action.payload.data }
                        : u
                ),
            };
        case 'DELETE_USUARIO':
            return {
                ...state,
                usuarios: state.usuarios.filter((u) => u.username !== action.payload),
            };

        default:
            return state;
    }
}

export function StockProvider({ children }) {
    const [state, dispatch] = useReducer(stockReducer, initialState);

    return (
        <StockContext.Provider value={{ state, dispatch }}>
            {children}
        </StockContext.Provider>
    );
}

export function useStock() {
    const context = useContext(StockContext);
    if (!context) {
        throw new Error('useStock must be used within a StockProvider');
    }
    return context;
}
