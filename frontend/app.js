// ==================== CONFIGURACIÓN ====================
const API_URL = 'http://localhost:3000/api/personas';

// ==================== ELEMENTOS DEL DOM ====================
const tabButtons = document.querySelectorAll('.menu-btn');
const tabContents = document.querySelectorAll('.tab-content');
const formPersona = document.getElementById('formPersona');
const btnRefrescar = document.getElementById('btnRefrescar');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const totalPersonas = document.getElementById('totalPersonas');
const mensajeEstado = document.getElementById('mensajeEstado');
const modal = document.getElementById('modalEditar');
const formEditar = document.getElementById('formEditar');
const btnCancelar = document.getElementById('btnCancelar');
const closeBtn = document.querySelector('.close');

// ==================== EVENT LISTENERS ====================

// Cambio de tabs
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remover clase active de todos los botones
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(tc => tc.classList.remove('active'));

        // Agregar clase active al botón clickeado
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');

        // Cargar personas cuando se abre la pestaña de listar
        if (tabId === 'listar') {
            cargarPersonas();
        }
    });
});

// Envío del formulario de nueva persona
formPersona.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Obtener valores del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const edad = parseInt(document.getElementById('edad').value, 10);
    const email = document.getElementById('email').value.trim();

    // Validación local
    if (!validarFormulario(nombre, apellido, edad, email)) {
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre,
                apellido,
                edad,
                email
            })
        });

        const data = await response.json();

        if (response.ok) {
            mostrarMensaje('✓ Persona guardada correctamente', 'success');
            formPersona.reset();
            limpiarErrores();

            // Ir a la pestaña de listar después de 1.5s
            setTimeout(() => {
                document.querySelector('[data-tab="listar"]').click();
            }, 1500);
        } else {
            mostrarMensaje(data.detalle || 'Error al guardar la persona', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarMensaje('Error de conexión con el servidor', 'error');
    }
});

// Botón refrescar
btnRefrescar.addEventListener('click', cargarPersonas);

// Modal
closeBtn.addEventListener('click', cerrarModal);
btnCancelar.addEventListener('click', cerrarModal);
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        cerrarModal();
    }
});

// Envío del formulario de edición
formEditar.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('editId').value;
    const nombre = document.getElementById('editNombre').value.trim();
    const apellido = document.getElementById('editApellido').value.trim();
    const edad = parseInt(document.getElementById('editEdad').value, 10);
    const email = document.getElementById('editEmail').value.trim();

    // Validación local
    if (!validarFormulario(nombre, apellido, edad, email)) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre,
                apellido,
                edad,
                email
            })
        });

        const data = await response.json();

        if (response.ok) {
            mostrarMensaje('✓ Persona actualizada correctamente', 'success');
            cerrarModal();
            cargarPersonas();
        } else {
            mostrarMensaje(data.detalle || 'Error al actualizar la persona', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarMensaje('Error de conexión con el servidor', 'error');
    }
});

// ==================== FUNCIONES ====================

/**
 * Cargar todas las personas desde la API
 */
async function cargarPersonas() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (response.ok && data.datos) {
            renderizarTabla(data.datos);
            totalPersonas.textContent = `Total: ${data.cantidad} ${data.cantidad === 1 ? 'persona' : 'personas'}`;
        } else {
            cuerpoTabla.innerHTML = '<tr class="fila-vacia"><td colspan="6">Error al cargar las personas</td></tr>';
        }
    } catch (error) {
        console.error('Error:', error);
        cuerpoTabla.innerHTML = '<tr class="fila-vacia"><td colspan="6">Error de conexión con el servidor</td></tr>';
    }
}

/**
 * Renderizar tabla de personas
 */
function renderizarTabla(personas) {
    if (personas.length === 0) {
        cuerpoTabla.innerHTML = '<tr class="fila-vacia"><td colspan="6">No hay personas cargadas</td></tr>';
        return;
    }

    cuerpoTabla.innerHTML = personas.map(persona => `
        <tr>
            <td>${persona.id}</td>
            <td>${persona.apellido}</td>
            <td>${persona.nombre}</td>
            <td>${persona.edad}</td>
            <td>${persona.email}</td>
            <td>
                <div class="acciones">
                    <button class="btn btn-warning" onclick="abrirModalEditar(${persona.id}, '${persona.nombre}', '${persona.apellido}', ${persona.edad}, '${persona.email}')">
                        ✏️ Editar
                    </button>
                    <button class="btn btn-danger" onclick="eliminarPersona(${persona.id})">
                        🗑️ Eliminar
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

/**
 * Validar formulario
 */
function validarFormulario(nombre, apellido, edad, email) {
    let esValido = true;

    // Limpiar errores previos
    limpiarErrores();

    // Validar nombre
    if (!nombre || nombre.length === 0) {
        mostrarError('nombre', 'El nombre es obligatorio');
        esValido = false;
    }

    // Validar apellido
    if (!apellido || apellido.length === 0) {
        mostrarError('apellido', 'El apellido es obligatorio');
        esValido = false;
    }

    // Validar edad
    if (!edad || isNaN(edad)) {
        mostrarError('edad', 'La edad debe ser un número');
        esValido = false;
    } else if (edad < 0 || edad > 99) {
        mostrarError('edad', 'La edad debe estar entre 0 y 99');
        esValido = false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        mostrarError('email', 'El email debe tener un formato válido');
        esValido = false;
    }

    return esValido;
}

/**
 * Mostrar error en un campo
 */
function mostrarError(campo, mensaje) {
    const errorElement = document.getElementById(`error${campo.charAt(0).toUpperCase() + campo.slice(1)}`);
    const input = document.getElementById(campo);
    
    if (errorElement) {
        errorElement.textContent = mensaje;
    }
    
    if (input) {
        input.classList.add('error');
    }
}

/**
 * Limpiar errores
 */
function limpiarErrores() {
    const errorElements = document.querySelectorAll('.error-msg');
    const inputsConError = document.querySelectorAll('input.error');

    errorElements.forEach(el => el.textContent = '');
    inputsConError.forEach(input => input.classList.remove('error'));
}

/**
 * Mostrar mensaje de estado
 */
function mostrarMensaje(mensaje, tipo) {
    mensajeEstado.textContent = mensaje;
    mensajeEstado.className = `mensaje-estado show ${tipo}`;

    // Desaparecer después de 4 segundos
    setTimeout(() => {
        mensajeEstado.classList.remove('show');
    }, 4000);
}

/**
 * Abrir modal para editar
 */
function abrirModalEditar(id, nombre, apellido, edad, email) {
    document.getElementById('editId').value = id;
    document.getElementById('editNombre').value = nombre;
    document.getElementById('editApellido').value = apellido;
    document.getElementById('editEdad').value = edad;
    document.getElementById('editEmail').value = email;

    modal.classList.add('show');
}

/**
 * Cerrar modal
 */
function cerrarModal() {
    modal.classList.remove('show');
    formEditar.reset();
}

/**
 * Eliminar una persona
 */
async function eliminarPersona(id) {
    if (!confirm('¿Está seguro que desea eliminar esta persona?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            mostrarMensaje('✓ Persona eliminada correctamente', 'success');
            cargarPersonas();
        } else {
            mostrarMensaje(data.detalle || 'Error al eliminar la persona', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        mostrarMensaje('Error de conexión con el servidor', 'error');
    }
}

// ==================== INICIALIZACIÓN ====================
// Cargar personas cuando se abre la página
window.addEventListener('load', () => {
    console.log('✓ Aplicación de Gestión de Personas iniciada');
});
