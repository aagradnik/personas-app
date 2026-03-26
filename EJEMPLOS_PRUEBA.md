# 🧪 EJEMPLOS DE PRUEBA DE API

Esta guía contiene ejemplos de uso de los endpoints. Puedes probarlos con:
- **curl** (línea de comandos)
- **Postman** (cliente gráfico)
- **Thunder Client** (extensión VS Code)

---

## 🌐 Base URL
```
http://localhost:3000/api/personas
```

---

## 1. CREAR PERSONA (POST)

### Usando curl
```bash
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 30,
    "email": "juan@example.com"
  }'
```

### Respuesta exitosa (201)
```json
{
  "exito": true,
  "mensaje": "Persona creada correctamente",
  "datos": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 30,
    "email": "juan@example.com"
  }
}
```

### Respuesta con error - Edad inválida (400)
```bash
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": -5,
    "email": "juan@example.com"
  }'
```

```json
{
  "error": "La edad debe ser mayor a cero"
}
```

### Respuesta con error - Email inválido (400)
```bash
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 30,
    "email": "email-sin-arroba"
  }'
```

```json
{
  "error": "El email debe tener un formato válido (ejemplo: usuario@dominio.com)"
}
```

### Respuesta con error - Campo faltante (400)
```bash
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez"
  }'
```

```json
{
  "error": "Todos los campos son obligatorios: nombre, apellido, edad, email",
  "campos_requeridos": ["nombre", "apellido", "edad", "email"]
}
```

---

## 2. LISTAR TODAS LAS PERSONAS (GET)

### Usando curl
```bash
curl -X GET http://localhost:3000/api/personas
```

### Respuesta (200)
```json
{
  "exito": true,
  "cantidad": 3,
  "datos": [
    {
      "id": 1,
      "nombre": "Juan",
      "apellido": "Pérez",
      "edad": 30,
      "email": "juan@example.com",
      "fecha_creacion": "2024-03-26 10:30:00"
    },
    {
      "id": 2,
      "nombre": "María",
      "apellido": "García",
      "edad": 28,
      "email": "maria@example.com",
      "fecha_creacion": "2024-03-26 10:32:00"
    },
    {
      "id": 3,
      "nombre": "Carlos",
      "apellido": "López",
      "edad": 35,
      "email": "carlos@example.com",
      "fecha_creacion": "2024-03-26 10:35:00"
    }
  ]
}
```

### Nota: Orden alfabético
La respuesta se devuelve ordenada por **apellido** (ASC) y luego por **nombre** (ASC).

---

## 3. OBTENER PERSONA POR ID (GET)

### Usando curl
```bash
curl -X GET http://localhost:3000/api/personas/1
```

### Respuesta (200)
```json
{
  "exito": true,
  "datos": {
    "id": 1,
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 30,
    "email": "juan@example.com",
    "fecha_creacion": "2024-03-26 10:30:00"
  }
}
```

### Respuesta con error - ID no existe (404)
```bash
curl -X GET http://localhost:3000/api/personas/999
```

```json
{
  "error": "Persona no encontrada"
}
```

---

## 4. ACTUALIZAR PERSONA (PUT)

### Usando curl
```bash
curl -X PUT http://localhost:3000/api/personas/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan José",
    "apellido": "Pérez García",
    "edad": 31,
    "email": "juannuevo@example.com"
  }'
```

### Respuesta exitosa (200)
```json
{
  "exito": true,
  "mensaje": "Persona actualizada correctamente",
  "datos": {
    "id": 1,
    "nombre": "Juan José",
    "apellido": "Pérez García",
    "edad": 31,
    "email": "juannuevo@example.com"
  }
}
```

### Respuesta con error - Validación (400)
```bash
curl -X PUT http://localhost:3000/api/personas/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan",
    "apellido": "Pérez",
    "edad": 0,
    "email": "juan@example.com"
  }'
```

```json
{
  "error": "La edad debe ser mayor a cero"
}
```

---

## 5. ELIMINAR PERSONA (DELETE)

### Usando curl
```bash
curl -X DELETE http://localhost:3000/api/personas/1
```

### Respuesta exitosa (200)
```json
{
  "exito": true,
  "mensaje": "Persona eliminada correctamente"
}
```

### Respuesta con error - ID no existe (500)
```bash
curl -X DELETE http://localhost:3000/api/personas/999
```

```json
{
  "error": "Error al eliminar la persona",
  "detalle": "SQLITE_CONSTRAINT: UNIQUE constraint failed: personas.id"
}
```

---

## 📋 FLUJO DE PRUEBA COMPLETO

### Paso 1: Crear 3 personas
```bash
# Persona 1
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan","apellido":"Pérez","edad":30,"email":"juan@example.com"}'

# Persona 2
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{"nombre":"María","apellido":"García","edad":28,"email":"maria@example.com"}'

# Persona 3
curl -X POST http://localhost:3000/api/personas \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Carlos","apellido":"López","edad":35,"email":"carlos@example.com"}'
```

### Paso 2: Listar todas
```bash
curl -X GET http://localhost:3000/api/personas
```

Verá: García María, López Carlos, Pérez Juan (ordenadas alfabéticamente)

### Paso 3: Obtener una persona
```bash
curl -X GET http://localhost:3000/api/personas/1
```

### Paso 4: Actualizar
```bash
curl -X PUT http://localhost:3000/api/personas/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan","apellido":"Pérez","edad":31,"email":"juan.nuevo@example.com"}'
```

### Paso 5: Eliminar
```bash
curl -X DELETE http://localhost:3000/api/personas/1
```

### Paso 6: Listar de nuevo
```bash
curl -X GET http://localhost:3000/api/personas
```

Verá: García María, López Carlos (Juan Pérez fue eliminada)

---

## 🔍 PRUEBA CON POSTMAN

### 1. Importar colección
1. Abrir Postman
2. Click en "Import"
3. Seleccionar "Raw text"
4. Pegar la colección JSON (abajo)

### JSON de Colección Postman
```json
{
  "info": {
    "name": "Personas API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Crear Persona",
      "request": {
        "method": "POST",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"nombre\":\"Juan\",\"apellido\":\"Pérez\",\"edad\":30,\"email\":\"juan@example.com\"}"
        },
        "url": {"raw": "http://localhost:3000/api/personas", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["api", "personas"]}
      }
    },
    {
      "name": "Listar Personas",
      "request": {
        "method": "GET",
        "url": {"raw": "http://localhost:3000/api/personas", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["api", "personas"]}
      }
    },
    {
      "name": "Obtener Persona",
      "request": {
        "method": "GET",
        "url": {"raw": "http://localhost:3000/api/personas/1", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["api", "personas", "1"]}
      }
    },
    {
      "name": "Actualizar Persona",
      "request": {
        "method": "PUT",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {"mode": "raw", "raw": "{\"nombre\":\"Juan José\",\"apellido\":\"Pérez\",\"edad\":31,\"email\":\"juan.nuevo@example.com\"}"},
        "url": {"raw": "http://localhost:3000/api/personas/1", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["api", "personas", "1"]}
      }
    },
    {
      "name": "Eliminar Persona",
      "request": {
        "method": "DELETE",
        "url": {"raw": "http://localhost:3000/api/personas/1", "protocol": "http", "host": ["localhost"], "port": "3000", "path": ["api", "personas", "1"]}
      }
    }
  ]
}
```

---

## ✅ CASOS DE PRUEBA

### Validaciones correctas
- ✓ Crear persona con todos los datos válidos
- ✓ Listar personas ordenadas alfabéticamente
- ✓ Actualizar solo algunos campos
- ✓ Eliminar persona existente

### Errores esperados
- ✗ Crear sin campos obligatorios → Error 400
- ✗ Crear con edad ≤ 0 → Error 400
- ✗ Crear con email inválido → Error 400
- ✗ Obtener ID que no existe → Error 404
- ✗ Actualizar con datos inválidos → Error 400

---

## 🔗 Herramientas recomendadas
- **curl**: Preinstalado en Windows 10+ / Mac / Linux
- **Postman**: https://www.postman.com/
- **Thunder Client**: Extensión VS Code (más ligero)
- **REST Client**: Extensión VS Code (permite probar directo en archivos)

---
