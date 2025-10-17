# Tarea 3 - Formulario de Registro con Formularios Reactivos

Este proyecto implementa un formulario de registro de usuario utilizando Formularios Reactivos de Angular.

## Características

- Formulario visible en la ruta `/registro`
- alidaciones en todos los campos
- Botón de envío deshabilitado cuando el formulario es inválido
- Validación adicional en el handler del submit
- Validador personalizado para verificar que las contraseñas coincidan
- Mensajes de error descriptivos
- Diseño responsive y moderno

## Requisitos Previos

- Node.js (versión 18 o superior)
- Angular CLI (versión 17 o superior)

## Instalación

1. Clona el repositorio:
```bash
git clone [URL_DE_TU_REPOSITORIO]
cd tarea3
```

2. Instala las dependencias:
```bash
npm install
```

## Ejecución

Para ejecutar el proyecto en modo desarrollo:

```bash
ng serve
```

La aplicación estará disponible en `http://localhost:4200/registro`

## Validaciones Implementadas

### Campos del Formulario

1. **Nombre del usuario**
   - Requerido
   - Mínimo 2 caracteres

2. **Correo electrónico**
   - Requerido
   - Formato de correo válido

3. **Edad**
   - Requerido
   - Mínimo valor de 18 (mayor de edad)

4. **Contraseña**
   - Requerido
   - Mínimo 8 caracteres

5. **Confirmar contraseña**
   - Requerido
   - Debe coincidir con la contraseña

6. **Aceptar términos y condiciones**
   - Debe estar seleccionado

### Validación de Contraseñas

Se implementó un validador personalizado a nivel de formulario que verifica que ambas contraseñas coincidan.

### Validación en el Submit

El método `onSubmit()` incluye una validación adicional que previene el envío del formulario incluso si el botón es habilitado manualmente desde las herramientas del desarrollador.

## Estructura del Proyecto

```
tarea3/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── registro/
│   │   │       ├── registro.component.ts
│   │   │       ├── registro.component.html
│   │   │       └── registro.component.css
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   └── ...
└── ...
```

## Tecnologías Utilizadas

- Angular 17+
- Reactive Forms
- TypeScript
- CSS3

## Autor

[Tu Nombre]

## Licencia

Este proyecto fue creado como parte de una tarea académica.