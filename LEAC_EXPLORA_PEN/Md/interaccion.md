# LEAC Explora los Tesoros del Perú - Interacciones del Usuario

## Funcionalidades Principales

### 1. Sistema de Reservas
- **Selector de Fechas**: Calendario interactivo para elegir fechas de viaje
- **Cantidad de Personas**: Selector numérico con incremento/decremento
- **Precio Dinámico**: Actualización en tiempo real según selección
- **Métodos de Pago**: 
  - Yape (código QR generado)
  - PayPal (botón de pago)
  - Tarjeta de Crédito (formulario seguro)
  - Transferencia Bancaria (datos bancarios)

### 2. Sistema de Perfiles y Puntos
- **Niveles de Usuario**:
  - Plata (0-999 puntos): 5% descuento
  - Oro (1000-4999 puntos): 10% descuento + beneficios especiales
  - Diamante (5000+ puntos): 15% descuento + viajes gratis
- **Acumulación de Puntos**: 10 puntos por cada $1 gastado
- **Canje de Puntos**: Opción de canjear puntos por descuentos

### 3. Sistema de Comentarios y Valoraciones
- **Estrellas Interactivas**: Sistema de calificación 1-5 estrellas
- **Comentarios con Fotos**: Usuarios pueden subir fotos de sus viajes
- **Filtros de Comentarios**: Por destino, fecha, puntuación
- **Respuestas de la Empresa**: Moderación y respuestas oficiales

### 4. Buscador de Hoteles
- **Mapa Interactivo**: Mostrar hoteles cercanos al destino
- **Filtros Avanzados**: Precio, categoría, servicios, valoración
- **Reserva Directa**: Formulario de reserva integrado
- **Comparación de Precios**: Mostrar opciones en diferentes fechas

### 5. Autenticación de Usuario
- **Login con Google**: Botón de autenticación OAuth
- **Registro Tradicional**: Formulario con validación
- **Perfil de Usuario**: Dashboard personal con historial
- **Gestión de Reservas**: Ver, modificar, cancelar reservas

## Flujos de Interacción

### Flujo de Reserva
1. Seleccionar destino → 2. Elegir fechas → 3. Seleccionar paquete → 4. Personalizar viaje → 5. Pagar → 6. Confirmación

### Flujo de Registro
1. Click en "Registrarse" → 2. Opción de método → 3. Completar datos → 4. Verificar email → 5. Bienvenida con puntos de regalo

### Flujo de Canje de Puntos
1. Ver puntos disponibles → 2. Seleccionar recompensa → 3. Confirmar canje → 4. Aplicar descuento

## Elementos Interactivos
- **Carousel de Imágenes**: Destinos con navegación manual
- **Acordeón de FAQ**: Preguntas frecuentes expandibles
- **Modal de Pago**: Ventana emergente segura para pagos
- **Notificaciones Toast**: Confirmaciones y alertas
- **Loading States**: Indicadores de carga durante procesos