# Sistema de Reservas de Citas Médicas

## Descripción
Sistema de gestión de citas médicas desarrollado con **Next.js 14**, **TypeScript** y **Tailwind CSS**. Permite a los usuarios crear, visualizar, editar y eliminar citas médicas con validaciones de integridad de datos.

## Características Implementadas
- ✅ Listado de citas con búsqueda en tiempo real  
- ✅ Formulario de creación de citas con validaciones  
- ✅ Edición de citas existentes  
- ✅ Cambio de estado de citas (PENDING, CONFIRMED, CANCELLED)  
- ✅ Interfaz responsive con Tailwind CSS  
- ✅ Persistencia de datos en archivo JSON  
- ✅ Validación de fechas futuras y campos obligatorios  
- ✅ Notificaciones toast para feedback al usuario  

## Arquitectura y Tecnologías

### Frontend
- Next.js 14 con App Router  
- TypeScript para tipado estático  
- Tailwind CSS para estilos  
- React Hook Form para gestión de formularios  
- React Hot Toast para notificaciones  

### Backend Simulado
- Next.js API Routes para endpoints RESTful  
- Archivo JSON como sistema de persistencia  
- Operaciones síncronas de lectura/escritura con `fs` module  

## Problema de Actualización de la Tabla

### Identificación del Problema
La tabla de citas no se actualiza automáticamente después de crear una nueva cita debido a:

- **Estado Local No Actualizado:** El hook `useAppointments` mantiene un estado local que no se actualiza después de una operación exitosa  
- **Falta de Re-renderizado:** Los componentes que muestran la tabla no se re-renderizan cuando cambian los datos  

### Solución Implementada
Se ha corregido este problema implementando:

#### Actualización del Estado Local en el hook `useAppointments`:
```typescript
const addAppointment = async (data: Partial<Appointment>) => {
  try {
    const newAppointment = await createAppointment(data)
    setAppointments((prev) => [...prev, newAppointment]) // Actualización del estado
    toast.success("Cita creada con éxito ✅")
  } catch (err) {
    toast.error("Error al crear la cita")
  }
}
```

#### Patrón de Actualización Optimista para mejor experiencia de usuario:
```typescript
const removeAppointment = async (id: string) => {
  const previousAppointments = appointments // Guardar estado anterior
  setAppointments(prev => prev.filter(a => a.id !== id)) // Actualización optimista
  
  try {
    await deleteAppointmentById(id)
    toast.success("Cita eliminada con éxito 🗑️")
  } catch (err) {
    setAppointments(previousAppointments) // Revertir en caso de error
    toast.error("Error al eliminar la cita")
  }
}
```

#### Recarga Manual de Datos después de operaciones críticas:
```typescript
const loadAppointments = async () => {
  setLoading(true)
  try {
    const data = await fetchAppointments()
    setAppointments(data)
  } catch (err) {
    toast.error("Error al cargar citas")
  } finally {
    setLoading(false)
  }
}

// Llamar a loadAppointments después de operaciones que modifican datos
```

## Gestión de Datos y Persistencia

### Estructura de Datos
El sistema utiliza un archivo JSON (`src/lib/appointments.json`) como almacenamiento:
```json
[
  {
    "id": "123456789",
    "date": "2024-01-15T10:00:00.000Z",
    "description": "Consulta general",
    "status": "PENDING",
    "user": "Juan Pérez"
  }
]
```

### API Routes Implementadas
- `GET /api/appointments` - Obtener todas las citas  
- `POST /api/appointments` - Crear nueva cita  
- `GET /api/appointments/[id]` - Obtener cita específica  
- `PUT /api/appointments/[id]` - Actualizar cita existente  
- `DELETE /api/appointments/[id]` - Eliminar cita  

### Operaciones de Persistencia
```typescript
// Lectura de datos
function readData(): Appointment[] {
  const data = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(data) as Appointment[]
}

// Escritura de datos
function writeData(data: Appointment[]) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8")
}
```

### Gestión de Asincronía
Aunque la persistencia utiliza operaciones síncronas, el proyecto implementa un manejo robusto de operaciones asíncronas en la comunicación frontend-backend.

1. **API Routes:** Funciones asíncronas para solicitudes HTTP con manejo de errores y respuestas JSON.  
2. **Servicios con Fetch API:** Uso de async/await para operaciones CRUD:
```typescript
export async function fetchAppointments(): Promise<Appointment[]> {
  const res = await fetch("/api/appointments")
  if (!res.ok) throw new Error("Error fetching appointments")
  return res.json()
}
```
3. **Custom Hooks:** `useAppointments` gestiona el estado de operaciones asíncronas:
```typescript
const loadAppointments = async () => {
  setLoading(true)
  try {
    const data = await fetchAppointments()
    setAppointments(data)
  } catch (err) {
    toast.error("Error al cargar citas")
  } finally {
    setLoading(false)
  }
}
```

## Decisiones de Diseño
1. **Simplicidad en Persistencia:** Uso de archivo JSON para demostración. En producción se recomienda base de datos real.  
2. **Separación de Concerns:**  
   - Componentes de UI en `/components`  
   - Lógica de negocio en `/hooks` y `/services`  
   - Interfaces TypeScript en `/interfaces`  
   - Persistencia en `/lib`  
3. **Validaciones:**  
   - Fechas deben ser futuras  
   - Descripción no puede estar vacía  
   - Estados siguen enum predefinido (PENDING, CONFIRMED, CANCELLED)  
4. **Experiencia de Usuario:**  
   - Estados de carga durante operaciones  
   - Notificaciones toast  
   - Validación en tiempo real  
   - Actualización optimista de la interfaz  

## Instalación y Ejecución

### Prerrequisitos
- Node.js 18+  
- npm o yarn  

### Pasos
1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd infotech_appointments
```
2. Instalar dependencias:
```bash
npm install
```
3. Ejecutar en modo desarrollo:
```bash
npm run dev
```
4. Abrir en el navegador:
```
http://localhost:3000
```

## Estructura de Archivos
```
src/
├── app/
│   ├── api/
│   │   └── appointments/    # API Routes
│   │       ├── [id]/
│   │       │   └── route.ts
│   │       └── route.ts
│   ├── citas/              # Páginas de la aplicación
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   ├── crear/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   └── globals.css
├── components/             # Componentes reutilizables
├── hooks/                  # Custom hooks
│   └── useAppointments.ts
├── interfaces/             # Definiciones TypeScript
│   └── appointment.ts
├── lib/                    # Utilidades y persistencia
│   ├── db.ts               # Operaciones con el JSON
│   └── appointments.json   # Archivo de datos
└── services/               # Servicios API
    └── appointments.ts
```

## Uso de la Aplicación
- **Ver citas existentes:** Navegar a `/citas`  
- **Crear nueva cita:** Clic en "Nueva Cita" y completar el formulario  
- **Buscar citas:** Usar el campo de búsqueda  
- **Editar cita:** Clic en "Editar"  
- **Eliminar cita:** Clic en "Eliminar" y confirmar  

## Limitaciones y Consideraciones
- Archivo JSON adecuado solo para demostraciones  
- Operaciones síncronas pueden afectar rendimiento con muchos datos  
- No hay autenticación o autorización implementada  

## Posibles Mejoras Futuras
- Migrar a base de datos real (PostgreSQL, MongoDB)  
- Implementar autenticación de usuarios  
- Agregar roles (médico, paciente, administrador)  
- Sistema de notificaciones por email  
- Tests unitarios y de integración  

## Notas de Desarrollo
Este proyecto demuestra habilidades en:
- TypeScript e interfaces bien definidas  
- Arquitectura de componentes React  
- Manejo de estado y efectos secundarios  
- API design con Next.js API Routes  
- Validación de formularios  
- UI/UX con Tailwind CSS  
- Gestión de operaciones asíncronas  
- Patrones de actualización de estado y optimización de rendimiento  

## Autor
**David Alejandro Morcillo Benavidez** - Desarrollador Full Stack
