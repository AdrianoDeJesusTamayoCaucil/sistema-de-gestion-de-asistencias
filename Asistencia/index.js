let asistencias = [];

function cargarAsistencias() {
    const data = localStorage.getItem('asistencias');
    if (data) {
        asistencias = JSON.parse(data);
        actualizarTabla();
        actualizarEstadisticas();
    }
}

function guardarAsistencias() {
    localStorage.setItem('asistencias', JSON.stringify(asistencias));
}

function registrarAsistencia(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const estado = document.getElementById('estado').value;
    
    const asistencia = {
        id: Date.now(),
        nombre: nombre,
        estado: estado,
        fecha: new Date().toLocaleString('es-ES'),
        hora: new Date().toLocaleTimeString('es-ES')
    };
    
    asistencias.unshift(asistencia);
    guardarAsistencias();
    actualizarTabla();
    actualizarEstadisticas();
    
    document.getElementById('formAsistencia').reset();
}

function eliminarAsistencia(id) {
    if (confirm('¿Está seguro de eliminar este registro?')) {
        asistencias = asistencias.filter(a => a.id !== id);
        guardarAsistencias();
        actualizarTabla();
        actualizarEstadisticas();
    }
}

function actualizarTabla() {
    const container = document.getElementById('tablaContainer');
    
    if (asistencias.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                    <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"/>
                </svg>
                <p>No hay registros de asistencia aún</p>
            </div>
        `;
        return;
    }
    
    let html = `
        <table class="tabla-asistencias">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    asistencias.forEach(a => {
        html += `
            <tr>
                <td>${a.nombre}</td>
                <td><span class="estado ${a.estado}">${a.estado.toUpperCase()}</span></td>
                <td>${a.fecha.split(',')[0]}</td>
                <td>${a.hora}</td>
                <td><button class="btn-eliminar" onclick="eliminarAsistencia(${a.id})">Eliminar</button></td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
    `;
    
    container.innerHTML = html;
}

function actualizarEstadisticas() {
    const presentes = asistencias.filter(a => a.estado === 'presente').length;
    const ausentes = asistencias.filter(a => a.estado === 'ausente').length;
    const tarde = asistencias.filter(a => a.estado === 'tarde').length;
    
    document.getElementById('totalPresentes').textContent = presentes;
    document.getElementById('totalAusentes').textContent = ausentes;
    document.getElementById('totalTarde').textContent = tarde;
    document.getElementById('totalRegistros').textContent = asistencias.length;
}

document.getElementById('formAsistencia').addEventListener('submit', registrarAsistencia);

cargarAsistencias();