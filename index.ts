/**
 * Mi Plugin para OpenFactu
 *
 * Reemplaza "mi-plugin" por el nombre de tu plugin.
 * Documentacion: https://openfactuerp.org/plugins/crear-plugin/
 */

interface PluginContext {
  app: any;
  migration: {
    addCustomField: (opts: {
      pluginId: string;
      tableName: string;
      fieldName: string;
      type: 'TEXT' | 'INTEGER' | 'DECIMAL' | 'BOOLEAN' | 'JSONB';
      label: string;
    }) => Promise<void>;
    createTable: (opts: {
      pluginId: string;
      tableName: string;
      columns: Array<{
        name: string;
        type: 'TEXT' | 'INTEGER' | 'DECIMAL' | 'BOOLEAN' | 'JSONB' | 'UUID' | 'TIMESTAMP';
        primaryKey?: boolean;
        nullable?: boolean;
        default?: string;
      }>;
    }) => Promise<void>;
  };
  hooks: {
    register: (event: string, handler: (ctx: any) => Promise<void> | void) => void;
  };
  documents: {
    onBeforeCreate: (tableName: string, handler: (ctx: any) => Promise<void> | void) => void;
    onAfterCreate: (tableName: string, handler: (ctx: any) => Promise<void> | void) => void;
  };
  factuApi: any;
}

const PLUGIN_ID = 'mi-plugin'; // <-- Cambia esto

export const init = async ({ hooks, migration, documents, app }: PluginContext) => {
  console.log(`[${PLUGIN_ID}] Inicializando...`);

  // ─── 1. Campos personalizados (opcional) ───────────────────
  // Añade campos a tablas existentes del ERP.
  // Se prefijan automaticamente con "p_".
  //
  // await migration.addCustomField({
  //   pluginId: PLUGIN_ID,
  //   tableName: 'BusinessPartner',
  //   fieldName: 'loyalty_points',
  //   type: 'INTEGER',
  //   label: 'Puntos de fidelidad',
  // });

  // ─── 2. Tablas propias (opcional) ──────────────────────────
  // Crea tablas exclusivas del plugin.
  // Se prefijan automaticamente con "pt_".
  //
  // await migration.createTable({
  //   pluginId: PLUGIN_ID,
  //   tableName: 'activity_log',
  //   columns: [
  //     { name: 'id', type: 'UUID', primaryKey: true },
  //     { name: 'partnerId', type: 'UUID' },
  //     { name: 'action', type: 'TEXT' },
  //     { name: 'points', type: 'INTEGER' },
  //     { name: 'createdAt', type: 'TIMESTAMP', default: 'CURRENT_TIMESTAMP' },
  //   ],
  // });

  // ─── 3. Hooks de documentos (opcional) ─────────────────────
  // Se ejecutan antes/despues de crear documentos.
  // Solo se disparan si el plugin esta activo para ese tenant.
  //
  // Tipos disponibles:
  //   SalesInvoice, PurchaseInvoice, SalesOrder, PurchaseOrder,
  //   SalesDeliveryNote, PurchaseDeliveryNote
  //
  // documents.onBeforeCreate('SalesInvoice', async (ctx) => {
  //   // ctx.tenantId — ID del tenant
  //   // ctx.db       — Cliente de BD (drizzle, dentro de transaccion)
  //   // ctx.data     — Datos del documento que se va a crear
  //   // ctx.user     — Usuario que crea el documento
  //
  //   // Ejemplo: validar limite de facturacion
  //   if (ctx.data.total > 10000) {
  //     throw new Error('Limite de facturacion excedido');
  //   }
  // });
  //
  // documents.onAfterCreate('SalesInvoice', async (ctx) => {
  //   // El documento ya se creo — ctx.data tiene el ID y docNum
  //   console.log(`Factura creada: ${ctx.data.id}`);
  // });

  // ─── 4. Rutas API personalizadas (opcional) ────────────────
  // Inyecta endpoints en el servidor Express.
  //
  // app.get(`/api/plugins/${PLUGIN_ID}/status`, (req: any, res: any) => {
  //   res.json({ plugin: PLUGIN_ID, status: 'active' });
  // });

  console.log(`[${PLUGIN_ID}] Listo`);
};
