import { v4 as uuidv4 } from 'uuid';
/**
 * Mapeo de estados a sus descripciones legibles
 */
export const ESTADOS = {
    P: 'Pendiente',
    E: 'En curso',
    T: 'Terminada',
    C: 'Cancelada'
};
/**
 * [PARADIGMA POO] Clase que modela una Tarea
 * - Encapsulamiento: estado interno encapsulado en la instancia
 * - Identidad: cada tarea tiene un ID único (UUID)
 * - Comportamiento: métodos para presentación y manipulación
 */
export class Tarea {
    formatearFecha(fecha) {
        if (!fecha || fecha === 'N/A')
            return 'N/A';
        const partes = fecha.split('-');
        if (partes.length !== 3)
            return fecha;
        const [year, month, day] = partes;
        return `${day}-${month}-${year}`;
    }
    deFormatoUsuario(fechaUsuario) {
        if (!fechaUsuario || fechaUsuario.trim() === '')
            return '';
        const partes = fechaUsuario.split('-');
        if (partes.length !== 3)
            return fechaUsuario;
        const [day, month, year] = partes;
        return `${year}-${month}-${day}`;
    }
    /**
     * Constructor de Tarea
     * @param titulo Título de la tarea (requerido)
     * @param descripcion Descripción opcional
     * @param estado Estado inicial (P/E/T/C), por defecto 'P'
     * @param dificultad Nivel de dificultad 1-3, por defecto 1
     * @param fechaVencimiento Fecha de vencimiento opcional (YYYY-MM-DD)
     * @param id ID único (generado automáticamente si no se proporciona)
     * @param fechaCreacion Fecha de creación (generada automáticamente si no se proporciona)
     * @param últimaEdición Fecha de última edición (por defecto igual a fechaCreacion)
     * @param activo Marca de estado activo/eliminado lógicamente
     */
    constructor(titulo, descripcion, estado, dificultad, fechaVencimiento, id, fechaCreacion, últimaEdición, activo = true) {
        this.id = id ?? uuidv4();
        this.titulo = titulo;
        this.descripcion = descripcion ?? 'Sin descripción';
        this.estado = (estado ?? 'P');
        this.dificultad = typeof dificultad === 'string' ? parseInt(dificultad, 10) : (dificultad ?? 1);
        const fechaConvertida = this.deFormatoUsuario(fechaVencimiento ?? '');
        this.fechaVencimiento = fechaConvertida || null;
        this.fechaCreacion = fechaCreacion ?? new Date().toISOString().slice(0, 10);
        this.últimaEdición = últimaEdición ?? this.fechaCreacion;
        this.activo = activo;
    }
    /**
     * [ABSTRACCIÓN] Método estático para crear Tarea desde datos serializados (rehidratación desde JSON)
     * Evita generar ID nuevos innecesariamente al cargar desde persistencia
     * @param obj Datos parciales de la tarea
     * @returns Nueva instancia de Tarea
     */
    static from(obj) {
        return new Tarea(obj.titulo ?? 'Sin título', obj.descripcion ?? 'Sin descripción', obj.estado ?? 'P', obj.dificultad ?? 1, obj.fechaVencimiento ?? null, obj.id, obj.fechaCreacion, obj.últimaEdición, obj.activo ?? true);
    }
    /**
     * [ENCAPSULACIÓN] Actualiza la fecha de última edición
     * Se llama automáticamente cuando se modifica la tarea
     */
    registrarEdición() {
        this.últimaEdición = new Date().toISOString().slice(0, 10);
    }
    /**
     * [POLIMORFISMO] Retorna una representación resumida de la tarea
     * @returns String con formato: [Estado] Título (Dificultad) - ID
     */
    toString() {
        const estrellas = '⭐'.repeat(this.dificultad);
        const estadoLegible = ESTADOS[this.estado] || this.estado;
        return `[${estadoLegible}] ${this.titulo} (${estrellas}) - ID: ...${this.id.slice(-4)}`;
    }
    /**
     * [ABSTRACCIÓN] Retorna los detalles completos de la tarea
     * Ocultamos la complejidad del formato interno
     * @returns String con información completa formateada
     */
    obtenerDetalles() {
        return `\n===== DETALLES =====\nID Completo: ${this.id}\nTítulo: ${this.titulo}\nDescripción: ${this.descripcion}\nEstado: ${ESTADOS[this.estado]}\nDificultad: ${'⭐'.repeat(this.dificultad)}\nVencimiento: ${this.fechaVencimiento ? this.formatearFecha(this.fechaVencimiento) : 'N/A'}\nCreación: ${this.formatearFecha(this.fechaCreacion)}\nÚltima Edición: ${this.formatearFecha(this.últimaEdición)}\n====================`;
    }
}
