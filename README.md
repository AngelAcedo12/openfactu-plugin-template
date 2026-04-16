# OpenFactu Plugin Template

Plantilla para crear plugins de [OpenFactu](https://github.com/AngelAcedo12/OpenFactu).

## Como usar

1. Haz click en **"Use this template"** en GitHub
2. Clona tu nuevo repositorio en la carpeta `plugins/` de OpenFactu:

```bash
cd /ruta/a/openfactu/plugins
git clone https://github.com/tu-usuario/tu-plugin.git mi-plugin
```

3. Edita `index.ts` con la logica de tu plugin
4. Edita `manifest.json` con el nombre y descripcion
5. Reinicia el servidor de OpenFactu

## Estructura

```
mi-plugin/
├── index.ts          ← Logica del plugin (exporta init)
├── manifest.json     ← Metadatos y configuracion UI
└── README.md
```

## Que puedes hacer

- **Campos personalizados** — Añadir campos a tablas existentes (BusinessPartner, Item, etc.)
- **Tablas propias** — Crear tablas exclusivas para tu plugin
- **Hooks** — Ejecutar logica antes/despues de crear documentos
- **Rutas API** — Inyectar endpoints en el servidor
- **UI** — Añadir paginas y menus al frontend (con manifest.json)

## Hooks disponibles

Cada tipo de documento tiene dos eventos:

| Evento | Se ejecuta |
|--------|-----------|
| `{tipo}.beforeCreate` | Antes de insertar. Lanza error para cancelar. |
| `{tipo}.afterCreate` | Despues de insertar. |

Tipos: `salesInvoice`, `purchaseInvoice`, `salesOrder`, `purchaseOrder`, `salesDeliveryNote`, `purchaseDeliveryNote`

## Publicar en el Marketplace

Para que tu plugin aparezca en el [Marketplace de OpenFactu](https://openfactuerp.org/marketplace/):

1. Sube tu plugin a GitHub
2. Añade el topic **`openfactu-plugin`** al repositorio
3. Tu plugin aparecera automaticamente

## Documentacion

- [Crear un plugin](https://openfactuerp.org/plugins/crear-plugin/)
- [Activacion por empresa](https://openfactuerp.org/plugins/activacion/)
- [Marketplace](https://openfactuerp.org/plugins/marketplace/)

## Licencia

MIT
