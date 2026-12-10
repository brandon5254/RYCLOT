# RYCLOT — Diseño circular contemporáneo

Sitio web de RYCLOT desarrollado con React y Vite. Todo el contenido visible para el público está en español.

## Requisitos

- Node.js 20 o superior.
- Visual Studio Code.
- Conexión a internet para instalar las dependencias y cargar las tipografías.

## Abrir y ejecutar en Visual Studio Code

1. Descomprime el archivo ZIP.
2. Abre Visual Studio Code.
3. Selecciona **Archivo → Abrir carpeta** y elige la carpeta `ryclot-react`.
4. Abre una terminal dentro de Visual Studio Code.
5. Ejecuta estos comandos, uno por uno:

```bash
npm install
npm run dev
```

6. Abre en el navegador la dirección local que indique Vite, normalmente `http://localhost:5173`.

## Generar la versión para publicar

```bash
npm run build
```

El sitio listo para publicar se genera en la carpeta `dist`.

## Publicar en Render

1. Sube el contenido de esta carpeta a un repositorio de GitHub.
2. En Render, crea un sitio estático y conecta el repositorio.
3. Usa esta configuración:
   - **Comando de construcción:** `npm install && npm run build`
   - **Carpeta de publicación:** `dist`
4. Inicia la publicación.

El archivo `render.yaml` incluye esta configuración como referencia.

## Funcionalidades incluidas

- Navegación adaptable a celulares, tabletas y computadores.
- Colección de tres tamaños: pequeña, diaria y grande.
- Ventanas con detalles de cada modelo.
- Personalizador de tamaño, tipo de asa y tiras laterales.
- Vista previa que cambia según las opciones seleccionadas.
- Resumen del diseño y mensaje de pedido para WhatsApp.
- Número comercial configurado: **+57 320 691 9754**.
- Animación ilustrativa del proceso de transformación de una prenda.

## Datos que faltan por completar

- Agregar el enlace oficial de Instagram cuando se tenga.
- Reemplazar las ilustraciones y la animación conceptual por fotografías o videos propios cuando estén disponibles.
- Validar las medidas y características con prototipos físicos.
- Confirmar los precios, especialmente el valor adicional de las tiras laterales.

Los pedidos por WhatsApp quedan sujetos a la evaluación técnica de la prenda y a la confirmación de disponibilidad y precio.
