# Feature `tasks` para NativeScript + Angular (template Drawer)

Este paquete contiene todos los archivos **nuevos** necesarios para cumplir con la consigna.
Incluye:
- Módulo `TasksModule` + `TasksRoutingModule` (lazy load).
- 2 componentes: `TaskListComponent` y `TaskDetailComponent`.
- Servicio global `TasksService` (DI root).
- Estilos por plataforma `*.android.css` y `*.ios.css`.
- Ícono `ic_tasks` en `App_Resources` (Android/iOS).
- Snippets para integrar el router y el side drawer (carpeta `integrations`).

## Cómo integrar
1. Copia el contenido de `src/` **encima** de tu `src/` del proyecto.
2. Copia la carpeta `App_Resources/` **encima** de tu `App_Resources/` (no borra lo existente).
3. Abre `integrations/app-routing.patch.txt` y agrega la ruta lazy de `/tasks` en tu `app-routing.module.ts`.
4. Abre `integrations/modulo1-drawer-update.txt` y agrega el ítem de navegación en tu drawer dentro de `src/app/modulo1`.
5. Ejecuta el proyecto:
   ```bash
   ns run android   # o ns run ios
   ```

## Verificación de la consigna
- Navega al menú lateral → **Tasks**.
- Debes ver una lista con ícono (usa `res://ic_tasks`) y estilos diferentes en Android vs iOS.
- Tocar un elemento abre el detalle.
- En Android verás una **nota** específica (código protegido con `isAndroid`).

¡Listo!
