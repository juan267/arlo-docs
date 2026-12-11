// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightThemeRapide from "starlight-theme-rapide";

import netlify from "@astrojs/netlify";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://docs.arloagro.com",

  // Pages removed in the Nov 2026 docs restructure.
  redirects: {
    "/getting-started/first-week/": "/guides/start-your-farm/",
    "/en/getting-started/first-week/": "/en/guides/start-your-farm/",
    "/analysis/dashboard/": "/getting-started/dashboard/",
    "/en/analysis/dashboard/": "/en/getting-started/dashboard/",
    "/analysis/ai-analysis/": "/assistant/overview/",
    "/en/analysis/ai-analysis/": "/en/assistant/overview/",
    "/analysis/data-to-action/": "/guides/track-costs/",
    "/en/analysis/data-to-action/": "/en/guides/track-costs/",
    "/analysis/executive-reports/": "/advanced/exports/",
    "/en/analysis/executive-reports/": "/en/advanced/exports/",
    "/role-guides/owner/": "/getting-started/users-roles/",
    "/en/role-guides/owner/": "/en/getting-started/users-roles/",
    "/role-guides/admin/": "/getting-started/users-roles/",
    "/en/role-guides/admin/": "/en/getting-started/users-roles/",
    "/role-guides/supervisor/": "/guides/start-your-farm/",
    "/en/role-guides/supervisor/": "/en/guides/start-your-farm/",
    "/sanitation/ai-form-builder/": "/sanitation/forms/guide/",
    "/en/sanitation/ai-form-builder/": "/en/sanitation/forms/guide/",
    "/sanitation/data-entry/": "/sanitation/launcher/",
    "/en/sanitation/data-entry/": "/en/sanitation/launcher/",
    "/sanitation/forms/alerts/": "/alerts/configure/",
    "/en/sanitation/forms/alerts/": "/en/alerts/configure/",
    "/sanitation/reports/map-reports/": "/sanitation/reports/",
    "/en/sanitation/reports/map-reports/": "/en/sanitation/reports/",
    "/sanitation/reports/analytical-reports/": "/sanitation/reports/",
    "/en/sanitation/reports/analytical-reports/": "/en/sanitation/reports/",
    "/sanitation/reports/assessment-guide/": "/sanitation/reports/",
    "/en/sanitation/reports/assessment-guide/": "/en/sanitation/reports/",
    "/field-tasks/execution/": "/field-tasks/log-work/",
    "/en/field-tasks/execution/": "/en/field-tasks/log-work/",
    "/field-tasks/guides/": "/guides/weekly-field-work/",
    "/en/field-tasks/guides/": "/en/guides/weekly-field-work/",
    "/supplies/configuration/": "/supplies/introduction/",
    "/en/supplies/configuration/": "/en/supplies/introduction/",
    "/supplies/providers/": "/supplies/catalog/",
    "/en/supplies/providers/": "/en/supplies/catalog/",
    "/supplies/rebalancing/": "/supplies/stock/",
    "/en/supplies/rebalancing/": "/en/supplies/stock/",
    "/supplies/guide/": "/supplies/reports/",
    "/en/supplies/guide/": "/en/supplies/reports/",
    "/harvest/vehicles/": "/harvest/setup/",
    "/en/harvest/vehicles/": "/en/harvest/setup/",
    "/harvest/units/": "/harvest/setup/",
    "/en/harvest/units/": "/en/harvest/setup/",
    "/harvest/groups/": "/harvest/setup/",
    "/en/harvest/groups/": "/en/harvest/setup/",
    "/harvest/guide/": "/harvest/reports/",
    "/en/harvest/guide/": "/en/harvest/reports/",
    "/statements/list/": "/statements/introduction/",
    "/en/statements/list/": "/en/statements/introduction/",
    "/statements/guide/": "/statements/create/",
    "/en/statements/guide/": "/en/statements/create/",
    "/alerts/ai-alerts/": "/alerts/configure/",
    "/en/alerts/ai-alerts/": "/en/alerts/configure/",
    "/alerts/farm-settings/": "/alerts/settings/",
    "/en/alerts/farm-settings/": "/en/alerts/settings/",
    "/alerts/manage/": "/alerts/settings/",
    "/en/alerts/manage/": "/en/alerts/settings/",
  },

  integrations: [starlight({
    favicon: "favicon.ico",
    plugins: [starlightThemeRapide()],
    customCss: ["./src/styles/custom.css"],
    title: "Docs",
    defaultLocale: "root",
    locales: {
      // English docs in `src/content/docs/en/`
      en: {
        label: "English",
      },
      // Spanish docs in `src/content/docs/` (root)
      root: {
        label: "Español",
        lang: "es",
      },
    },
    logo: {
      light: "./src/assets/logo.svg",
      dark: "./src/assets/logo-dark.svg",
    },
    components: {
      SocialIcons: "./src/components/SocialIcons.astro",
      Head: "./src/components/Head.astro",
    },
    sidebar: [
      {
        label: "Ir a Arlo",
        link: "https://arloagro.com",
        translations: { en: "Go to Arlo" },
        attrs: { target: "_blank" },
      },
      {
        label: "Comenzando",
        translations: { en: "Getting Started" },
        items: [
          { label: "Bienvenido", slug: "getting-started/welcome", translations: { en: "Welcome" } },
          { label: "Crear tu finca", slug: "getting-started/farm-setup", translations: { en: "Create your farm" } },
          { label: "Lotes", slug: "getting-started/lots", translations: { en: "Lots" } },
          { label: "Agregar y cambiar de finca", slug: "getting-started/add-farm", translations: { en: "Add and switch farms" } },
          { label: "Usuarios y permisos", slug: "getting-started/users-roles", translations: { en: "Users and permissions" } },
          { label: "Panel de control y clima", slug: "getting-started/dashboard", translations: { en: "Dashboard and weather" } },
          { label: "App móvil y búsqueda", slug: "getting-started/mobile-and-search", translations: { en: "Mobile app and search" } },
        ],
      },
      {
        label: "Guías",
        translations: { en: "Guides" },
        items: [
          { label: "Pon en marcha tu finca", slug: "guides/start-your-farm", translations: { en: "Get your farm running" } },
          { label: "Controla tus costos", slug: "guides/track-costs", translations: { en: "Track your costs" } },
          { label: "Sanidad semanal", slug: "guides/weekly-sanitation", translations: { en: "Weekly sanitation" } },
          { label: "Labores de la semana", slug: "guides/weekly-field-work", translations: { en: "Weekly field work" } },
          { label: "De la cosecha a la venta", slug: "guides/harvest-to-sale", translations: { en: "From harvest to sale" } },
          { label: "Inventario de insumos", slug: "guides/supply-inventory", translations: { en: "Supply inventory" } },
          { label: "Programa de aplicaciones", slug: "guides/spray-program", translations: { en: "Spray program" } },
          { label: "Mantén tu maquinaria al día", slug: "guides/machinery-upkeep", translations: { en: "Keep your machinery up to date" } },
        ],
      },
      {
        label: "Sanidad",
        translations: { en: "Sanitation" },
        items: [
          { label: "Introducción", slug: "sanitation/introduction", translations: { en: "Introduction" } },
          { label: "Curso en video", slug: "sanitation/course", translations: { en: "Video course" } },
          { label: "Formularios", slug: "sanitation/forms/guide", translations: { en: "Forms" } },
          { label: "Preguntas del formulario", slug: "sanitation/forms/custom-fields", translations: { en: "Form questions" } },
          { label: "Monitores", slug: "sanitation/monitors", translations: { en: "Monitors" } },
          { label: "Calendario de rutas", slug: "sanitation/calendar", translations: { en: "Route calendar" } },
          { label: "Hacer una ruta", slug: "sanitation/launcher", translations: { en: "Do a field route" } },
          { label: "Revisar una ruta", slug: "sanitation/route-analysis", translations: { en: "Review a route" } },
          { label: "Reportes", slug: "sanitation/reports", translations: { en: "Reports" } },
        ],
      },
      {
        label: "Labores",
        translations: { en: "Field Tasks" },
        items: [
          { label: "Introducción", slug: "field-tasks/introduction", translations: { en: "Introduction" } },
          { label: "Contratistas y cuadrillas", slug: "field-tasks/contractors", translations: { en: "Contractors and crews" } },
          { label: "Catálogo de labores", slug: "field-tasks/tasks", translations: { en: "Field task catalog" } },
          { label: "Registrar labores", slug: "field-tasks/log-work", translations: { en: "Log field work" } },
          { label: "Ciclos de campo", slug: "field-tasks/cycles", translations: { en: "Field cycles" } },
          { label: "Registros históricos", slug: "field-tasks/backfill", translations: { en: "Past logs" } },
          { label: "Reportes", slug: "field-tasks/reports", translations: { en: "Reports" } },
        ],
      },
      {
        label: "Insumos",
        translations: { en: "Supplies" },
        items: [
          { label: "Introducción", slug: "supplies/introduction", translations: { en: "Introduction" } },
          { label: "Proveedores y catálogo", slug: "supplies/catalog", translations: { en: "Providers and catalog" } },
          { label: "Entradas", slug: "supplies/entries", translations: { en: "Entries" } },
          { label: "Salidas", slug: "supplies/exits", translations: { en: "Exits" } },
          { label: "Inventario y rebalanceo", slug: "supplies/stock", translations: { en: "Stock and rebalancing" } },
          { label: "Reportes", slug: "supplies/reports", translations: { en: "Reports" } },
        ],
      },
      {
        label: "Aplicaciones",
        translations: { en: "Applications" },
        items: [
          { label: "Introducción", slug: "applications/introduction", translations: { en: "Introduction" } },
          { label: "Mezclas y rotación", slug: "applications/tank-mixes", translations: { en: "Tank mixes and rotation" } },
          { label: "Órdenes de aplicación", slug: "applications/orders", translations: { en: "Application orders" } },
          { label: "Registrar una aplicación", slug: "applications/record", translations: { en: "Record an application" } },
          { label: "Carencia y reentrada", slug: "applications/intervals", translations: { en: "Pre-harvest and re-entry" } },
          { label: "Objetivos y eficacia", slug: "applications/monitoring", translations: { en: "Targets and effectiveness" } },
          { label: "Registro de aplicaciones", slug: "applications/log", translations: { en: "Application log" } },
        ],
      },
      {
        label: "Maquinaria",
        translations: { en: "Machinery" },
        items: [
          { label: "Introducción", slug: "machinery/introduction", translations: { en: "Introduction" } },
          { label: "Máquinas", slug: "machinery/machines", translations: { en: "Machines" } },
          { label: "Horas de máquina", slug: "machinery/hours", translations: { en: "Machine hours" } },
          { label: "Planes de mantenimiento", slug: "machinery/plans", translations: { en: "Maintenance plans" } },
          { label: "Registrar mantenimiento", slug: "machinery/records", translations: { en: "Record maintenance" } },
          { label: "Máquinas en labores y salidas", slug: "machinery/field-work", translations: { en: "Machines on field tasks and exits" } },
        ],
      },
      {
        label: "Cosecha",
        translations: { en: "Harvest" },
        items: [
          { label: "Introducción", slug: "harvest/introduction", translations: { en: "Introduction" } },
          { label: "Vehículos, unidades y grupos", slug: "harvest/setup", translations: { en: "Vehicles, units and groups" } },
          { label: "Ciclos de cosecha", slug: "harvest/cycles", translations: { en: "Harvest cycles" } },
          { label: "Plan e inventario", slug: "harvest/scheduling", translations: { en: "Plan and inventory" } },
          { label: "Ingresos de cosecha", slug: "harvest/entries", translations: { en: "Harvest entries" } },
          { label: "Reportes", slug: "harvest/reports", translations: { en: "Reports" } },
        ],
      },
      {
        label: "Embolse",
        translations: { en: "Bagging" },
        items: [
          { label: "Introducción", slug: "bagging/introduction", translations: { en: "Introduction" } },
          { label: "Registrar embolse", slug: "bagging/record", translations: { en: "Record bagging" } },
          { label: "Reportes", slug: "bagging/reports", translations: { en: "Reports" } },
        ],
      },
      {
        label: "Remisiones",
        translations: { en: "Statements" },
        items: [
          { label: "Introducción", slug: "statements/introduction", translations: { en: "Introduction" } },
          { label: "Crear una remisión", slug: "statements/create", translations: { en: "Create a statement" } },
          { label: "Liquidaciones", slug: "statements/settlements", translations: { en: "Settlements" } },
          { label: "Ajustes", slug: "statements/configuration", translations: { en: "Settings" } },
          { label: "Clientes y catálogos", slug: "statements/clients", translations: { en: "Clients and catalogs" } },
          { label: "Reportes", slug: "statements/reports", translations: { en: "Reports" } },
        ],
      },
      {
        label: "Costos",
        translations: { en: "Costs" },
        items: [
          { label: "Cómo se calculan", slug: "costs/how-costs-work", translations: { en: "How costs are calculated" } },
          { label: "Costos indirectos", slug: "costs/indirect-costs", translations: { en: "Indirect costs" } },
          { label: "PyG de lotes", slug: "costs/lot-pnl", translations: { en: "Lot P&L" } },
        ],
      },
      {
        label: "Formularios personalizados",
        translations: { en: "Custom Forms" },
        items: [
          { label: "Introducción", slug: "custom-forms/introduction", translations: { en: "Introduction" } },
          { label: "Crear un formulario", slug: "custom-forms/create", translations: { en: "Create a form" } },
          { label: "Llenar formularios", slug: "custom-forms/fill", translations: { en: "Fill forms" } },
          { label: "Exportar respuestas", slug: "custom-forms/export", translations: { en: "Export responses" } },
        ],
      },
      {
        label: "Alertas",
        translations: { en: "Alerts" },
        items: [
          { label: "Introducción", slug: "alerts/overview", translations: { en: "Introduction" } },
          { label: "Alertas de sanidad", slug: "alerts/configure", translations: { en: "Sanitation alerts" } },
          { label: "Alertas de clima", slug: "alerts/weather", translations: { en: "Weather alerts" } },
          { label: "Ajustes y reportes por email", slug: "alerts/settings", translations: { en: "Settings and email reports" } },
        ],
      },
      {
        label: "Asistente de IA",
        translations: { en: "AI Assistant" },
        items: [
          { label: "Asistente de IA", slug: "assistant/overview", translations: { en: "AI assistant" } },
          { label: "WhatsApp", slug: "assistant/whatsapp", translations: { en: "WhatsApp" } },
          { label: "Apps de IA conectadas", slug: "assistant/connected-ai-apps", translations: { en: "Connected AI apps" } },
        ],
      },
      {
        label: "Herramientas",
        translations: { en: "Tools" },
        items: [
          { label: "Cargas masivas", slug: "advanced/bulk-uploads", translations: { en: "Bulk uploads" } },
          { label: "Exportaciones", slug: "advanced/exports", translations: { en: "Exports" } },
        ],
      },
    ],
  }), sitemap()],

  adapter: netlify(),
});