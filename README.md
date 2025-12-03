# Frontend Zapato Marca

Frontend desarrollado en Angular para la gestión de zapatos y marcas.

## Instalación

1. Instalar dependencias:
```bash
npm install
```

## Desarrollo

Ejecutar el servidor de desarrollo:
```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## Build

Para compilar el proyecto:
```bash
npm run build
```

## Estructura

- `/pages/home` - Página de inicio
- `/pages/shoes` - Gestión de zapatos
- `/pages/brands` - Gestión de marcas
- `/pages/contact` - Página de contacto
- `/commons/menu` - Componente de menú de navegación

## Backend

Este frontend se conecta al backend Spring Boot que debe estar ejecutándose en `http://localhost:8080`

Endpoints utilizados:
- `GET/POST/PUT/DELETE /zapatos` - Gestión de zapatos
- `GET/POST/PUT/DELETE /marcas` - Gestión de marcas

