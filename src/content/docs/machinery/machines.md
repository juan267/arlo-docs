---
title: Máquinas
description: Agrega tus tractores, fumigadoras, implementos y otras máquinas con sus planes de mantenimiento, y duplica, edita o archiva una máquina.
---

Cada máquina se registra una vez, con su tipo, sus datos y los planes de mantenimiento que quieres que Arlo te recuerde. Necesitas permiso de escritura en Maquinaria.

## Agregar una máquina

![Formulario Nueva máquina con el tipo Fumigadora, el tanque, el tipo de fumigadora y los planes sugeridos](../../../assets/images/machinery/new-machine-es.webp)

1. Ve a **Finca → Maquinaria** y haz clic en **Agregar máquina**.
2. En **1. ¿Qué tipo de máquina es?**, elige el tipo. No se puede cambiar después.
3. Escribe el **Nombre**.
4. En una fumigadora, llena la **Capacidad del tanque (L)** y elige el **Tipo de fumigadora**.
5. Opcional: abre **Marca, modelo, serie o placa, año, foto y notas (opcional)**.
6. En **Planes de mantenimiento**, marca los que quieres que Arlo te recuerde.
7. Haz clic en **Guardar máquina**.

## Tipos de máquina

| Tipo | Para qué | Planes que sugiere Arlo |
|---|---|---|
| **Tractor** | Jala los implementos y las fumigadoras de remolque. | Cambio de aceite y filtro (cada 250 h o 365 días); Filtros de aire y combustible (cada 500 h o 365 días) |
| **Fumigadora** | Aplicar: de remolque, estacionaria, de espalda, motor de espalda o dron. | Limpieza de boquillas (cada 30 días); Calibración (cada 365 días) |
| **Implemento** | Va enganchado al tractor: guadaña de martillos, cortamalezas, rastra. | Cambio de martillos o cuchillas (cada 150 h o 365 días) |
| **Otra máquina** | Guadaña de mano, motosierra, hidrolavadora y otras con motor. | Ninguno |

## Qué significa cada campo

| Campo | Qué es |
|---|---|
| **Nombre** | Cómo aparece la máquina en registros, salidas y reportes. No puede repetirse entre máquinas activas. |
| **Código** | Arlo lo genera (`MAQ-001`). Puedes cambiarlo al editar. |
| **Capacidad del tanque (L)** | Solo fumigadoras. Los litros de un tanque lleno; en una estacionaria, el tanque o la caneca de la que normalmente toma. Los atajos llenan 20, 200, 600 o 2.000 L. Arlo lo usa para calcular los tanques de una [aplicación](/applications/record/). |
| **Tipo de fumigadora** | **De remolque**, **Estacionaria**, **De espalda**, **Motor de espalda**, **Dron** u **Otra**. |
| **Marca**, **Modelo**, **Serie o placa**, **Año** | Identifican la unidad. |
| **Foto** y **Notas** | Una imagen de la máquina y lo que quieras recordar de ella. |

Los planes sugeridos llegan sin marcar: solo se guardan los que marcas, y empiezan a contar el día que guardas la máquina. **Agregar otro plan** añade una fila con nombre, tipo y cada cuántas horas o días. Si sabes cuándo se hizo la última vez, edita el plan después de guardar. Ver [Planes de mantenimiento](/machinery/plans/).

:::tip
Con muchas máquinas, díctale la lista al [Asistente de IA](/assistant/overview/): crea varias en un paso y te pregunta si quieres los planes sugeridos.
:::

## Revisar la lista

La pestaña **Máquinas** agrupa las máquinas por tipo. Tractores e implementos muestran sus **Horas**, la antigüedad de la última lectura y el avance de cada plan. Las fumigadoras muestran **Tipo**, **Tanque**, **Limpieza de boquillas** y **Calibración**.

Filtra con **Todas**, **Vencido**, **Próximo** y **Archivadas**. Una máquina cuenta en el estado de su plan más urgente.

## La página de una máquina

![Página de un tractor con sus datos, sus planes, sus horas y la Bitácora](../../../assets/images/machinery/machine-es.webp)

Haz clic en el nombre de la máquina para ver:

- Sus datos, con **Editar**, **Duplicar** y **Archivar**.
- **Planes de mantenimiento**: el estado de cada plan. Ver [Planes de mantenimiento](/machinery/plans/).
- **Horas**: las horas a hoy y de dónde salen. Ver [Horas de máquina](/machinery/hours/).
- **Bitácora**: mantenimientos, usos y lecturas, del más reciente al más antiguo.

## Duplicar, editar o archivar

- **Duplicar**: crea una máquina con los datos y los planes de esta, menos la serie o placa y la foto. Los planes empiezan a contar hoy. Úsalo para varias unidades del mismo modelo y cambia el nombre.
- **Editar**: cambia todo menos el tipo.
- **Archivar**: la máquina deja de aparecer en registros y salidas nuevos, y sus planes dejan de avisar. Su historial se conserva.
- **Reactivar**: en la pestaña **Archivadas**. No se puede si otra máquina activa ya usa su nombre o su código.

Las máquinas no se eliminan.

## Relacionado

- [Planes de mantenimiento](/machinery/plans/)
- [Horas de máquina](/machinery/hours/)
- [Máquinas en labores y salidas](/machinery/field-work/)
