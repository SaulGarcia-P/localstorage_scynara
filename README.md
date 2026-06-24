# Scynara Local

Versión completa de Scynara que funciona exclusivamente en el navegador. Conserva la estructura, diseño y módulos de la aplicación original, pero reemplaza el backend y MySQL por una base relacional almacenada en `localStorage`.

## Funciones

- Registro de nuevas tiendas y administradores.
- Inicio y cierre de sesión.
- Roles de administrador, empleado e invitado.
- CRUD de usuarios y empleados.
- CRUD de clientes.
- CRUD de proveedores.
- CRUD de productos e inventario.
- Registro, consulta y cancelación de ventas.
- Descuento y devolución automática de existencias.
- Dashboard y alertas calculados con datos locales.
- Reportes dinámicos de ventas, inventario, clientes y proveedores.
- Evaluaciones y testimonios.
- Temas claro, oscuro y automático.
- Exportación, importación y restauración de la base local.
- Contraseñas protegidas con Argon2id; nunca se guardan en texto plano.
- Respaldos limitados a la tienda del usuario y sin credenciales.

## Usuarios de demostración

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | `admin@scynara.com` | `aAdmin1234!` |
| Empleado | `mariana.lopez@scynara.com` | `Mariana1234!` |
| Empleado | `carlos.mendoza@scynara.com` | `Carlos1234!` |
| Invitado | `invitado@scynara.com` | `Invitado1234!` |

El invitado puede consultar información, pero no modificarla.

## Instalación

```bash
pnpm install
pnpm dev
```

No requiere variables de entorno, servidor ni base de datos externa.

## Producción

```bash
pnpm build
pnpm preview
```

## Despliegue en Railway

El repositorio incluye la configuración necesaria para Railway. Solo hay que crear un proyecto, conectarlo con este repositorio y desplegarlo.

Railway usará Node.js 22 para construir la aplicación y Nginx para servirla. No es necesario agregar variables de entorno ni configurar manualmente el puerto.

## Almacenamiento

La información se guarda bajo la clave:

```text
scynara_local_database_v1
```

Desde el módulo **Datos locales** es posible descargar un respaldo JSON, importarlo posteriormente o restaurar los datos de demostración.

## Licencia

Este proyecto está publicado bajo la licencia MIT.
