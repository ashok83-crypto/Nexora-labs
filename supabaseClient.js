const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };


/**
 * Supabase-backed entity replacement.
 * Mirrors the Base44 entity SDK interface (list, filter, create, get, update, delete)
 * but routes all operations through the supabase-crud backend function.
 */

async function invokeCrud(params) {
  const res = await db.functions.invoke('supabase-crud', params);
  if (res?.error) throw new Error(res.error);
  return res?.data ?? [];
}

function buildOrder(sort) {
  if (!sort) return 'created_date.desc';
  if (typeof sort === 'string' && sort.startsWith('-')) {
    return `${sort.slice(1)}.desc`;
  }
  if (typeof sort === 'string') {
    return `${sort}.asc`;
  }
  return 'created_date.desc';
}

function buildFilters(filters) {
  if (!filters || typeof filters !== 'object') return undefined;
  const result = {};
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== null) {
      result[key] = `eq.${value}`;
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

function createEntityAdapter(table) {
  return {
    list: async (sort, limit = 50) => {
      const data = await invokeCrud({
        operation: 'list',
        table,
        order: buildOrder(sort),
        limit,
      });
      return Array.isArray(data) ? data : [];
    },
    filter: async (filters, sort, limit = 50) => {
      const data = await invokeCrud({
        operation: 'list',
        table,
        filters: buildFilters(filters),
        order: buildOrder(sort),
        limit,
      });
      return Array.isArray(data) ? data : [];
    },
    create: async (data) => {
      const result = await invokeCrud({ operation: 'create', table, data });
      return Array.isArray(result) ? result[0] : result;
    },
    get: async (id) => {
      const data = await invokeCrud({ operation: 'get', table, id });
      return Array.isArray(data) ? data[0] : data;
    },
    update: async (id, data) => {
      const result = await invokeCrud({ operation: 'update', table, id, data });
      return Array.isArray(result) ? result[0] : result;
    },
    delete: async (id) => {
      return invokeCrud({ operation: 'delete', table, id });
    },
  };
}

export const supabaseClient = {
  ClientRequest: createEntityAdapter('client_requests'),
  SupportTicket: createEntityAdapter('support_tickets'),
};