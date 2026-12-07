---
title: Aplicaciones
description: Planea, despacha y registra fumigaciones con mezcla de tanque, controla la carencia y la reentrada, y ten listo el registro para auditorías.
---

Una aplicación es una salida de insumos registrada como mezcla de tanque: una fumigación, un foliar, un herbicida o un drench sobre uno o varios lotes. Arlo calcula cada insumo con los tanques y las dosis, avisa antes de cosechar o entrar a un lote recién aplicado y arma el registro que piden ICA y GlobalG.A.P.

<iframe class="video" src="https://www.youtube-nocookie.com/embed/6Br0FhcOFZw?rel=0" title="Mezclas, carencia y registro de aplicaciones" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video: Mezclas, carencia y registro de aplicaciones (4:31).*

## Cómo funciona

![Salidas de insumos con la pestaña Por despachar y los botones Registro de aplicaciones, Planificar aplicación y Nueva salida](../../../assets/images/applications/dispatch-queue-es.webp)

1. Defines tus **mezclas** una vez, y el orden en que cada labor las rota.
2. Planeas la fumigación como **orden de aplicación** (`OA-`). No mueve inventario.
3. Bodega la **despacha**: se crea la salida (`SI-`), baja el inventario y empiezan la carencia y la reentrada.
4. Arlo **avisa** en cosecha, labores y rutas mientras el lote está restringido.
5. Las rutas de sanidad muestran si la aplicación bajó la plaga.
6. El **registro de aplicaciones** junta todo para la auditoría.

Una finca pequeña puede saltarse la orden y registrar la aplicación directamente en una salida.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Mezclas y rotación por lote | **Finca → Mezclas** |
| Rotación de mezclas de una labor | **Finca → Labores**, en la página de la labor |
| Carencia y reentrada de un insumo | **Finca → Insumos**, al editar el insumo |
| Órdenes por despachar y aplicaciones | **Captura de datos → Salida de insumos** |
| Planear dentro de un ciclo | **Planificación → Ciclos de campo** |
| Alertas sin aplicación y eficacia | **Reportes → Sanidad**, pestaña **Hallazgos** |
| Registro de aplicaciones | **Reportes → Insumos** |
| Lotes restringidos hoy | **Panel de Control** |

## Tareas comunes

- [Mezclas y rotación](/applications/tank-mixes/)
- [Órdenes de aplicación](/applications/orders/)
- [Registrar una aplicación](/applications/record/)
- [Carencia y reentrada](/applications/intervals/)
- [Objetivos y eficacia de control](/applications/monitoring/)
- [Registro de aplicaciones](/applications/log/)

## Permisos

Aplicaciones usa los permisos de [Insumos](/supplies/introduction/); no tiene uno propio.

- **Ver** mezclas y órdenes: **Lectura** en Insumos.
- **Crear mezclas y planear órdenes**: **Lectura** en Insumos y **Escritura** en Insumos, Labores o Sanidad.
- **Despachar y registrar aplicaciones**: **Escritura** en Insumos.
- **Avisos de carencia y reentrada**: los ve quien tenga **Lectura** en Insumos, Cosecha, Labores o Sanidad.

## Relacionado

- [Planea y controla tus aplicaciones](/guides/spray-program/)
- [Salidas de insumos](/supplies/exits/)
- [Reportes de sanidad](/sanitation/reports/)
