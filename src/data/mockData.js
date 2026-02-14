// ===========================================================
// Mock Data — Sistema de Control de Stock
// Replace these with API calls when backend is ready.
// ===========================================================

export const categorias = [
    'Ferretería',
    'Electricidad',
    'Construcción',
    'Pinturería',
    'Herramientas',
    'Plomería',
];

export const kpiData = [
    {
        id: 1,
        title: 'Total de Artículos',
        value: '1,248',
        change: '+12%',
        changeType: 'positive',
        icon: 'Package',
        color: '#6366f1',
    },
    {
        id: 2,
        title: 'Almacenes Activos',
        value: '5',
        change: '+1',
        changeType: 'positive',
        icon: 'Warehouse',
        color: '#06b6d4',
    },
    {
        id: 3,
        title: 'Inventarios Pendientes',
        value: '3',
        change: '-2',
        changeType: 'negative',
        icon: 'ClipboardList',
        color: '#f59e0b',
    },
];

export const articulosIniciales = [
    { id: 'ART-001', descripcion: 'Tornillo Hexagonal M8x25', categoria: 'Ferretería', precio: 150.00, stock: 340, ubicacion: 'Depósito Central' },
    { id: 'ART-002', descripcion: 'Arandela Plana 3/8"', categoria: 'Ferretería', precio: 25.50, stock: 1200, ubicacion: 'Depósito Central' },
    { id: 'ART-003', descripcion: 'Cable UTP Cat6 (metro)', categoria: 'Electricidad', precio: 890.00, stock: 500, ubicacion: 'Sucursal Córdoba' },
    { id: 'ART-004', descripcion: 'Interruptor Termomagnético 20A', categoria: 'Electricidad', precio: 4500.00, stock: 45, ubicacion: 'Sucursal Córdoba' },
    { id: 'ART-005', descripcion: 'Cemento Portland x 50kg', categoria: 'Construcción', precio: 8900.00, stock: 120, ubicacion: 'Depósito Central' },
    { id: 'ART-006', descripcion: 'Pintura Látex Interior x 20L', categoria: 'Pinturería', precio: 32000.00, stock: 35, ubicacion: 'Sucursal Rosario' },
    { id: 'ART-007', descripcion: 'Cinta Métrica 5m', categoria: 'Herramientas', precio: 3200.00, stock: 80, ubicacion: 'Depósito Central' },
    { id: 'ART-008', descripcion: 'Destornillador Phillips #2', categoria: 'Herramientas', precio: 1800.00, stock: 95, ubicacion: 'Depósito Central' },
    { id: 'ART-009', descripcion: 'Llave Combinada 13mm', categoria: 'Herramientas', precio: 2100.00, stock: 60, ubicacion: 'Depósito Zona Norte' },
    { id: 'ART-010', descripcion: 'Tubo PVC 110mm x 4m', categoria: 'Plomería', precio: 12500.00, stock: 28, ubicacion: 'Depósito Zona Norte' },
    { id: 'ART-011', descripcion: 'Codo PVC 90° 110mm', categoria: 'Plomería', precio: 1900.00, stock: 150, ubicacion: 'Depósito Central' },
    { id: 'ART-012', descripcion: 'Cinta Aisladora 20m', categoria: 'Electricidad', precio: 650.00, stock: 320, ubicacion: 'Sucursal Córdoba' },
    { id: 'ART-013', descripcion: 'Broca HSS 8mm', categoria: 'Herramientas', precio: 1500.00, stock: 70, ubicacion: 'Depósito Central' },
    { id: 'ART-014', descripcion: 'Masilla para Exteriores x 1kg', categoria: 'Pinturería', precio: 4200.00, stock: 55, ubicacion: 'Sucursal Rosario' },
    { id: 'ART-015', descripcion: 'Hierro Ø 8mm x 12m', categoria: 'Construcción', precio: 7800.00, stock: 200, ubicacion: 'Depósito Central' },
    { id: 'ART-016', descripcion: 'Arena Gruesa x m³', categoria: 'Construcción', precio: 15000.00, stock: 40, ubicacion: 'Depósito Zona Norte' },
    { id: 'ART-017', descripcion: 'Disyuntor Diferencial 25A', categoria: 'Electricidad', precio: 18500.00, stock: 22, ubicacion: 'Sucursal Córdoba' },
    { id: 'ART-018', descripcion: 'Soldadura Estaño 1mm (rollo)', categoria: 'Electricidad', precio: 3500.00, stock: 85, ubicacion: 'Depósito Central' },
    { id: 'ART-019', descripcion: 'Lija al Agua #120', categoria: 'Pinturería', precio: 280.00, stock: 400, ubicacion: 'Sucursal Rosario' },
    { id: 'ART-020', descripcion: 'Rodillo de Lana 22cm', categoria: 'Pinturería', precio: 2800.00, stock: 48, ubicacion: 'Sucursal Rosario' },
];

export const ubicacionesIniciales = [
    {
        id: 1,
        nombre: 'Depósito Central',
        direccion: 'Av. San Martín 1200, CABA',
        items: 580,
        capacidadMaxima: 680,
        estado: 'Activo',
        tipo: 'principal',
    },
    {
        id: 2,
        nombre: 'Sucursal Córdoba',
        direccion: 'Bv. Illia 342, Córdoba',
        items: 310,
        capacidadMaxima: 500,
        estado: 'Activo',
        tipo: 'sucursal',
    },
    {
        id: 3,
        nombre: 'Sucursal Rosario',
        direccion: 'Corrientes 890, Rosario',
        items: 205,
        capacidadMaxima: 430,
        estado: 'Activo',
        tipo: 'sucursal',
    },
    {
        id: 4,
        nombre: 'Depósito Zona Norte',
        direccion: 'Ruta 8 km 42, Pilar',
        items: 123,
        capacidadMaxima: 400,
        estado: 'Activo',
        tipo: 'deposito',
    },
    {
        id: 5,
        nombre: 'Depósito Zona Sur',
        direccion: 'Camino Negro 1500, Quilmes',
        items: 30,
        capacidadMaxima: 250,
        estado: 'Mantenimiento',
        tipo: 'deposito',
    },
];

export const planificadoresIniciales = [
    {
        id: 'INV-001',
        nombre: 'Inventario General Q1',
        ubicacion: 'Depósito Central',
        fecha: '2026-03-01',
        estado: 'Pendiente',
        articulos: ['ART-001', 'ART-002', 'ART-005', 'ART-007', 'ART-008'],
        creador: 'Carlos M.',
        resultados: null,
    },
    {
        id: 'INV-002',
        nombre: 'Conteo Sucursal Córdoba',
        ubicacion: 'Sucursal Córdoba',
        fecha: '2026-02-20',
        estado: 'Pendiente',
        articulos: ['ART-003', 'ART-004', 'ART-012', 'ART-017'],
        creador: 'Laura S.',
        resultados: null,
    },
    {
        id: 'INV-003',
        nombre: 'Auditoría Zona Norte',
        ubicacion: 'Depósito Zona Norte',
        fecha: '2026-02-10',
        estado: 'Completado',
        articulos: ['ART-009', 'ART-010', 'ART-016'],
        creador: 'Pedro G.',
        resultados: {
            contados: 3,
            diferencias: 1,
            fecha_ejecucion: '2026-02-10',
        },
    },
];

export const actividadReciente = [
    { id: 1, accion: 'Ingreso de mercadería', usuario: 'Carlos M.', fecha: '13/02/2026 14:30', ubicacion: 'Depósito Central' },
    { id: 2, accion: 'Ajuste de inventario', usuario: 'Laura S.', fecha: '13/02/2026 11:15', ubicacion: 'Sucursal Córdoba' },
    { id: 3, accion: 'Transferencia entre depósitos', usuario: 'Pedro G.', fecha: '12/02/2026 17:45', ubicacion: 'Depósito Zona Norte' },
    { id: 4, accion: 'Baja de artículos', usuario: 'Ana R.', fecha: '12/02/2026 09:20', ubicacion: 'Sucursal Rosario' },
];

export const usuarios = [
    { username: 'admin', password: 'admin123', nombre: 'Carlos Méndez', rol: 'Administrador' },
    { username: 'operario', password: 'op123', nombre: 'Laura Sánchez', rol: 'Operario' },
    { username: 'operario2', password: 'op123', nombre: 'Pedro García', rol: 'Operario' },
    { username: 'operario3', password: 'op123', nombre: 'Ana Rodríguez', rol: 'Operario' },
];
