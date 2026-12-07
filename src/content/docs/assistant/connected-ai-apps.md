---
title: Apps de IA conectadas
description: Conecta Claude, ChatGPT o Grok a Arlo para consultar y registrar datos de tus fincas desde esa app, y revoca el acceso cuando quieras.
---

Conecta Claude, ChatGPT, Grok o Claude Code a Arlo para preguntar por tus fincas y registrar datos desde esa app. La app actúa como tú en todas las fincas a las que tienes acceso.

![Página Apps de IA conectadas con la URL del conector y los pasos para Claude, ChatGPT, Grok y Claude Code](../../../assets/images/assistant/connected-ai-apps-es.webp)

<iframe class="video" src="https://www.youtube-nocookie.com/embed/OKR5hso1nWM?rel=0&amp;start=67" title="Curso de Sanidad 7 de 7: Informes de sanidad con IA" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video, parte 7 de 7 del [Curso de Sanidad en Arlo](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (4:00). Empieza en «Conecta tu app de IA».*

## Conectar una app

1. Abre el menú de usuario (tu nombre) → **Integraciones** y haz clic en **Administrar apps de IA conectadas**.
2. Copia la URL del conector: `https://arloagro.com/mcp`.
3. Agrégala en tu app como conector personalizado:
   - **Claude**: Settings → Connectors → Add custom connector. Pega la URL y haz clic en Add.
   - **ChatGPT**: Settings → Apps y busca Arlo. Si no aparece, activa Developer mode en Advanced settings, haz clic en Create app y pega la URL.
   - **Grok**: en grok.com, Connectors → New Connector → Custom. Pega la URL y guarda.
   - **Claude Code**: ejecuta `claude mcp add --transport http arlo https://arloagro.com/mcp`. Luego abre `/mcp`, elige arlo y selecciona Authenticate.
4. Inicia sesión en Arlo. En la pantalla **Conectar {app} a Arlo**, haz clic en **Autorizar**.

La app aparece en **Apps de IA conectadas**. La **Guía paso a paso**, en arloagro.com/connect-ai, tiene más detalle.

## Qué puede hacer la app

Usa las mismas herramientas que el [Asistente de IA](/assistant/overview/), salvo la búsqueda web. Nombra la finca en la conversación para que la app sepa cuál usar.

- **Consultar**: registros y métricas de lotes, cosecha, labores, insumos, sanidad, remisiones y demás módulos, y esta documentación.
- **Registrar**: ingresos de cosecha, salidas de insumos, órdenes de aplicación y su despacho, trabajo hecho, labores planeadas, el catálogo de labores, la copia de precios de un ciclo de cosecha, alertas de sanidad, formularios de sanidad y sus preguntas, remisiones y la confirmación de liquidaciones del cliente.

Las herramientas tienen nombres en inglés, por ejemplo `create_supply_exit` o `log_field_task`.

:::caution
No hay tarjeta de **Confirmar**. El registro se guarda cuando la app ejecuta la herramienta, tras su propio aviso de aprobación. Revisa los datos antes de aprobar.
:::

Cada consulta o registro requiere el permiso **Chat IA** en esa finca y el mismo permiso de módulo que en la web. Sin **Ver Precios**, la app no ve precios ni costos.

## Revocar el acceso

1. Ve a **Integraciones → Apps de IA conectadas**. Cada app muestra cuándo se aprobó y su último uso.
2. Haz clic en **Revocar** en la app.
3. Confirma.

Para volver a usarla, tendrás que conectarla de nuevo. **Cerrar todas las sesiones** en tu usuario también revoca todas tus apps de IA conectadas.

## Relacionado

- [Asistente de IA](/assistant/overview/)
- [WhatsApp](/assistant/whatsapp/)
- [Usuarios y permisos](/getting-started/users-roles/)
