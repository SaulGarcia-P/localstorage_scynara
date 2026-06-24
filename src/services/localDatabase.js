import { hashPassword, verifyPassword } from "./passwordSecurity";

const DATABASE_KEY = "scynara_local_database_v1";
const SESSION_KEY = "scynara_local_session_v1";

const now = new Date();
const isoDaysAgo = (days, hours = 0) =>
  new Date(now.getTime() - days * 86400000 - hours * 3600000).toISOString();
const isoDaysAhead = (days) =>
  new Date(now.getTime() + days * 86400000).toISOString().slice(0, 10);

const seedDatabase = () => ({
  version: 1,
  stores: [
    {
      id_tienda: 1,
      nombre: "Scynara Demo",
      direccion: "Av. Universidad 1200, Ciudad de México",
    },
  ],
  users: [
    {
      id_usuario: 1,
      id_tienda: 1,
      nombre: "Administrador General",
      correo: "admin@scynara.com",
      telefono: "5551234567",
      passwordHash: "$argon2id$v=19$m=19456,t=2,p=1$HpMDp0gCvkHQesHJwuSXzw$9xqquF2FgxXt4OB/orT5uh6i5mhbJV0XB/w7VdLHsU0",
      rol: "ADMINISTRADOR",
      estado: "ACTIVO",
      nivel_acceso: "TOTAL",
      permisos: "ACCESO_GENERAL",
    },
    {
      id_usuario: 2,
      id_tienda: 1,
      nombre: "Mariana López",
      correo: "mariana.lopez@scynara.com",
      telefono: "5552103487",
      passwordHash: "$argon2id$v=19$m=19456,t=2,p=1$b0y5WFc0VNKfyCs7B5jmlg$EpAwLtCwpOhNVWUCs7JiilULAsLUwnGx+hDT9n8A1+g",
      rol: "EMPLEADO",
      estado: "ACTIVO",
      tipo_jornada: "Completa",
      horario_entrada: "08:00",
      horario_salida: "16:00",
    },
    {
      id_usuario: 3,
      id_tienda: 1,
      nombre: "Carlos Mendoza",
      correo: "carlos.mendoza@scynara.com",
      telefono: "5553748216",
      passwordHash: "$argon2id$v=19$m=19456,t=2,p=1$wEYmPL8XJgwd+9bT9FzjsQ$x0inVrXimoA1J09Y5Q0VI4Ca32rfcKXiSeS1pCEcMYo",
      rol: "EMPLEADO",
      estado: "ACTIVO",
      tipo_jornada: "Medio",
      horario_entrada: "14:00",
      horario_salida: "20:00",
    },
    {
      id_usuario: 4,
      id_tienda: 1,
      nombre: "Usuario Invitado",
      correo: "invitado@scynara.com",
      telefono: "5559876543",
      passwordHash: "$argon2id$v=19$m=19456,t=2,p=1$nbhh4D/+RAcNRIrtR4TTzw$SjwoRF068Qb0qRQUInLb382n/7SuCgG4dvV/KrRWBSw",
      rol: "INVITADO",
      estado: "ACTIVO",
      tipo_jornada: "Completa",
      horario_entrada: "08:00",
      horario_salida: "16:00",
    },
  ],
  categories: [
    { id_categoria: 1, categoria: "Abarrotes" },
    { id_categoria: 2, categoria: "Bebidas" },
    { id_categoria: 3, categoria: "Lácteos" },
    { id_categoria: 4, categoria: "Limpieza" },
    { id_categoria: 5, categoria: "Mascotas" },
    { id_categoria: 6, categoria: "Otros" },
  ],
  suppliers: [
    { id_proveedor: 1, id_tienda: 1, id_categoria: 1, nombre: "Distribuidora La Paloma", telefono: "5551002001", correo: "ventas@lapaloma.mx", direccion: "Central de Abasto, Iztapalapa", estado: "ACTIVO", tiempo_entregas: "24" },
    { id_proveedor: 2, id_tienda: 1, id_categoria: 2, nombre: "Bebidas del Centro", telefono: "5551002002", correo: "pedidos@bebidascentro.mx", direccion: "Vallejo, Azcapotzalco", estado: "ACTIVO", tiempo_entregas: "24" },
    { id_proveedor: 3, id_tienda: 1, id_categoria: 3, nombre: "Lácteos del Valle", telefono: "5551002003", correo: "contacto@lacteosvalle.mx", direccion: "Tlalnepantla, Estado de México", estado: "ACTIVO", tiempo_entregas: "12" },
    { id_proveedor: 4, id_tienda: 1, id_categoria: 4, nombre: "Hogar Limpio MX", telefono: "5551002004", correo: "ventas@hogarlimpio.mx", direccion: "Naucalpan, Estado de México", estado: "ACTIVO", tiempo_entregas: "72" },
    { id_proveedor: 5, id_tienda: 1, id_categoria: 5, nombre: "Mascotas Felices", telefono: "5551002005", correo: "mayoreo@mascotasfelices.mx", direccion: "Iztacalco, Ciudad de México", estado: "ACTIVO", tiempo_entregas: "48" },
  ],
  customers: [
    { id_cliente: 1, id_tienda: 1, nombre: "Ana Martínez", direccion: "Av. Universidad 120, CDMX", telefono: "5512347801", correo: "ana.martinez@email.com", RFC: "MARA920315AB2" },
    { id_cliente: 2, id_tienda: 1, nombre: "Roberto Sánchez", direccion: "Calle Fresno 45, CDMX", telefono: "5512347802", correo: "roberto.sanchez@email.com", RFC: null },
    { id_cliente: 3, id_tienda: 1, nombre: "Lucía Hernández", direccion: "Insurgentes Sur 830, CDMX", telefono: "5512347803", correo: "lucia.hernandez@email.com", RFC: null },
    { id_cliente: 4, id_tienda: 1, nombre: "Diego Ramírez", direccion: "Río Lerma 210, CDMX", telefono: "5512347804", correo: "diego.ramirez@email.com", RFC: null },
    { id_cliente: 5, id_tienda: 1, nombre: "Fernanda Torres", direccion: "Calz. de Tlalpan 1550, CDMX", telefono: "5512347805", correo: "fernanda.torres@email.com", RFC: null },
    { id_cliente: 6, id_tienda: 1, nombre: "Público General", direccion: "Sucursal Scynara Demo", telefono: "5512347899", correo: "publico@scynara.com", RFC: null },
  ],
  products: [
    { id_producto: 1, id_tienda: 1, id_proveedor: 1, id_categoria: 1, nombre: "Arroz Morelos 1 kg", cantidad: 34, precio_caja: 320, precio_unitario: 28, fecha_caducidad: null },
    { id_producto: 2, id_tienda: 1, id_proveedor: 1, id_categoria: 1, nombre: "Frijol negro 1 kg", cantidad: 22, precio_caja: 390, precio_unitario: 35, fecha_caducidad: null },
    { id_producto: 3, id_tienda: 1, id_proveedor: 1, id_categoria: 1, nombre: "Aceite vegetal 900 ml", cantidad: 18, precio_caja: 510, precio_unitario: 48, fecha_caducidad: null },
    { id_producto: 4, id_tienda: 1, id_proveedor: 1, id_categoria: 1, nombre: "Atún en agua 140 g", cantidad: 5, precio_caja: 410, precio_unitario: 24, fecha_caducidad: null },
    { id_producto: 5, id_tienda: 1, id_proveedor: 2, id_categoria: 2, nombre: "Refresco cola 600 ml", cantidad: 46, precio_caja: 290, precio_unitario: 18, fecha_caducidad: null },
    { id_producto: 6, id_tienda: 1, id_proveedor: 2, id_categoria: 2, nombre: "Agua mineral 1 l", cantidad: 27, precio_caja: 210, precio_unitario: 16, fecha_caducidad: null },
    { id_producto: 7, id_tienda: 1, id_proveedor: 2, id_categoria: 2, nombre: "Jugo de naranja 1 l", cantidad: 12, precio_caja: 360, precio_unitario: 32, fecha_caducidad: isoDaysAhead(12) },
    { id_producto: 8, id_tienda: 1, id_proveedor: 3, id_categoria: 3, nombre: "Leche entera 1 l", cantidad: 20, precio_caja: 265, precio_unitario: 27, fecha_caducidad: isoDaysAhead(7) },
    { id_producto: 9, id_tienda: 1, id_proveedor: 3, id_categoria: 3, nombre: "Yogur natural 1 kg", cantidad: 4, precio_caja: 420, precio_unitario: 46, fecha_caducidad: isoDaysAhead(18) },
    { id_producto: 10, id_tienda: 1, id_proveedor: 3, id_categoria: 3, nombre: "Queso panela 400 g", cantidad: 8, precio_caja: 680, precio_unitario: 72, fecha_caducidad: isoDaysAhead(25) },
    { id_producto: 11, id_tienda: 1, id_proveedor: 4, id_categoria: 4, nombre: "Detergente líquido 1 l", cantidad: 15, precio_caja: 540, precio_unitario: 58, fecha_caducidad: null },
    { id_producto: 12, id_tienda: 1, id_proveedor: 4, id_categoria: 4, nombre: "Cloro 1 l", cantidad: 3, precio_caja: 180, precio_unitario: 19, fecha_caducidad: null },
    { id_producto: 13, id_tienda: 1, id_proveedor: 5, id_categoria: 5, nombre: "Alimento para perro 2 kg", cantidad: 11, precio_caja: 890, precio_unitario: 98, fecha_caducidad: null },
    { id_producto: 14, id_tienda: 1, id_proveedor: 5, id_categoria: 5, nombre: "Arena para gato 5 kg", cantidad: 7, precio_caja: 760, precio_unitario: 85, fecha_caducidad: null },
  ],
  sales: [
    { id_venta: 1, id_tienda: 1, id_cliente: 1, id_usuario: 2, cliente_nombre: "Ana Martínez", vendedor_nombre: "Mariana López", metodo_pago: "TARJETA", total: 164, estado: "COMPLETADA", fecha_hora: isoDaysAgo(5, 2) },
    { id_venta: 2, id_tienda: 1, id_cliente: 2, id_usuario: 3, cliente_nombre: "Roberto Sánchez", vendedor_nombre: "Carlos Mendoza", metodo_pago: "EFECTIVO", total: 176, estado: "COMPLETADA", fecha_hora: isoDaysAgo(3, 1) },
    { id_venta: 3, id_tienda: 1, id_cliente: 3, id_usuario: 2, cliente_nombre: "Lucía Hernández", vendedor_nombre: "Mariana López", metodo_pago: "TRANSFERENCIA", total: 182, estado: "COMPLETADA", fecha_hora: isoDaysAgo(1, 3) },
    { id_venta: 4, id_tienda: 1, id_cliente: 6, id_usuario: 3, cliente_nombre: "Público General", vendedor_nombre: "Carlos Mendoza", metodo_pago: "EFECTIVO", total: 152, estado: "COMPLETADA", fecha_hora: isoDaysAgo(0, 2) },
  ],
  saleDetails: [
    { id_detalle: 1, id_venta: 1, id_producto: 1, producto_nombre: "Arroz Morelos 1 kg", cantidad: 2, precio_unitario_venta: 28, subtotal: 56 },
    { id_detalle: 2, id_venta: 1, id_producto: 5, producto_nombre: "Refresco cola 600 ml", cantidad: 3, precio_unitario_venta: 18, subtotal: 54 },
    { id_detalle: 3, id_venta: 1, id_producto: 8, producto_nombre: "Leche entera 1 l", cantidad: 2, precio_unitario_venta: 27, subtotal: 54 },
    { id_detalle: 4, id_venta: 2, id_producto: 2, producto_nombre: "Frijol negro 1 kg", cantidad: 2, precio_unitario_venta: 35, subtotal: 70 },
    { id_detalle: 5, id_venta: 2, id_producto: 3, producto_nombre: "Aceite vegetal 900 ml", cantidad: 1, precio_unitario_venta: 48, subtotal: 48 },
    { id_detalle: 6, id_venta: 2, id_producto: 11, producto_nombre: "Detergente líquido 1 l", cantidad: 1, precio_unitario_venta: 58, subtotal: 58 },
    { id_detalle: 7, id_venta: 3, id_producto: 7, producto_nombre: "Jugo de naranja 1 l", cantidad: 2, precio_unitario_venta: 32, subtotal: 64 },
    { id_detalle: 8, id_venta: 3, id_producto: 9, producto_nombre: "Yogur natural 1 kg", cantidad: 1, precio_unitario_venta: 46, subtotal: 46 },
    { id_detalle: 9, id_venta: 3, id_producto: 10, producto_nombre: "Queso panela 400 g", cantidad: 1, precio_unitario_venta: 72, subtotal: 72 },
    { id_detalle: 10, id_venta: 4, id_producto: 5, producto_nombre: "Refresco cola 600 ml", cantidad: 4, precio_unitario_venta: 18, subtotal: 72 },
    { id_detalle: 11, id_venta: 4, id_producto: 6, producto_nombre: "Agua mineral 1 l", cantidad: 2, precio_unitario_venta: 16, subtotal: 32 },
    { id_detalle: 12, id_venta: 4, id_producto: 4, producto_nombre: "Atún en agua 140 g", cantidad: 2, precio_unitario_venta: 24, subtotal: 48 },
  ],
  evaluations: [
    { id_evaluacion: 1, id_usuario: 1, autor: "Administrador General", calificacion: 5, comentario: "La información del negocio está organizada y es fácil de consultar.", estado: "APROBADA", fecha_creacion: isoDaysAgo(8) },
    { id_evaluacion: 2, id_usuario: 2, autor: "Mariana López", calificacion: 5, comentario: "Registrar ventas e inventario es rápido y sencillo.", estado: "APROBADA", fecha_creacion: isoDaysAgo(4) },
    { id_evaluacion: 3, id_usuario: 3, autor: "Carlos Mendoza", calificacion: 4, comentario: "Las alertas ayudan a detectar productos con pocas existencias.", estado: "APROBADA", fecha_creacion: isoDaysAgo(2) },
  ],
});

const clone = (value) => JSON.parse(JSON.stringify(value));
const nextId = (records, key) =>
  records.reduce((max, record) => Math.max(max, Number(record[key]) || 0), 0) + 1;

export const localError = (message, status = 400, errors = undefined) => {
  const error = new Error(message);
  error.response = { status, data: { message, ...(errors ? { errors } : {}) } };
  return error;
};

export const readDatabase = () => {
  const raw = localStorage.getItem(DATABASE_KEY);
  if (!raw) {
    const seeded = seedDatabase();
    localStorage.setItem(DATABASE_KEY, JSON.stringify(seeded));
    return seeded;
  }
  try {
    return JSON.parse(raw);
  } catch {
    const seeded = seedDatabase();
    localStorage.setItem(DATABASE_KEY, JSON.stringify(seeded));
    return seeded;
  }
};

export const writeDatabase = (database) => {
  localStorage.setItem(DATABASE_KEY, JSON.stringify(database));
  window.dispatchEvent(new CustomEvent("scynara:database-change"));
};

export const resetDatabase = () => {
  const current = requireWrite();
  if (current.rol !== "ADMINISTRADOR") {
    throw localError("Se requiere una cuenta de administrador.", 403);
  }

  const database = readDatabase();
  const seeded = seedDatabase();
  const currentSales = database.sales.filter((sale) => sameStore(sale, current));
  const currentSaleIds = new Set(currentSales.map((sale) => sale.id_venta));
  const currentUserIds = new Set(
    database.users
      .filter((user) => sameStore(user, current))
      .map((user) => user.id_usuario)
  );
  const useDemoData = current.id_tienda === 1;

  database.suppliers = [
    ...database.suppliers.filter((item) => !sameStore(item, current)),
    ...(useDemoData ? seeded.suppliers : []),
  ];
  database.customers = [
    ...database.customers.filter((item) => !sameStore(item, current)),
    ...(useDemoData ? seeded.customers : []),
  ];
  database.products = [
    ...database.products.filter((item) => !sameStore(item, current)),
    ...(useDemoData ? seeded.products : []),
  ];
  database.sales = [
    ...database.sales.filter((item) => !sameStore(item, current)),
    ...(useDemoData ? seeded.sales : []),
  ];
  database.saleDetails = [
    ...database.saleDetails.filter(
      (detail) => !currentSaleIds.has(detail.id_venta)
    ),
    ...(useDemoData ? seeded.saleDetails : []),
  ];
  database.evaluations = [
    ...database.evaluations.filter(
      (evaluation) => !currentUserIds.has(evaluation.id_usuario)
    ),
    ...(useDemoData
      ? seeded.evaluations.filter((evaluation) =>
          currentUserIds.has(evaluation.id_usuario)
        )
      : []),
  ];

  writeDatabase(database);
  return storeData(database, current);
};

const withoutCredentials = (user) => {
  const safeUser = { ...user };
  delete safeUser.password;
  delete safeUser.passwordHash;
  return safeUser;
};

const storeData = (database, current) => {
  const users = database.users.filter((user) => sameStore(user, current));
  const userIds = new Set(users.map((user) => user.id_usuario));
  const sales = database.sales.filter((sale) => sameStore(sale, current));
  const saleIds = new Set(sales.map((sale) => sale.id_venta));

  return {
    format: "scynara-store-backup",
    version: 2,
    exportedAt: new Date().toISOString(),
    store: clone(
      database.stores.find((store) => store.id_tienda === current.id_tienda)
    ),
    users: users.map(withoutCredentials),
    categories: clone(database.categories),
    suppliers: clone(
      database.suppliers.filter((supplier) => sameStore(supplier, current))
    ),
    customers: clone(
      database.customers.filter((customer) => sameStore(customer, current))
    ),
    products: clone(
      database.products.filter((product) => sameStore(product, current))
    ),
    sales: clone(sales),
    saleDetails: clone(
      database.saleDetails.filter((detail) => saleIds.has(detail.id_venta))
    ),
    evaluations: clone(
      database.evaluations.filter((evaluation) =>
        userIds.has(evaluation.id_usuario)
      )
    ),
  };
};

export const exportDatabase = () => {
  const current = requireSession();
  return storeData(readDatabase(), current);
};

export const importDatabase = (backup) => {
  const current = requireWrite();
  if (current.rol !== "ADMINISTRADOR") {
    throw localError("Se requiere una cuenta de administrador.", 403);
  }
  if (
    backup?.format !== "scynara-store-backup" ||
    !backup.store ||
    !Array.isArray(backup.products)
  ) {
    throw localError("El archivo no contiene una base de datos válida.");
  }
  if (Number(backup.store.id_tienda) !== current.id_tienda) {
    throw localError(
      "Este respaldo pertenece a otra tienda y no puede importarse aquí.",
      403
    );
  }

  const database = readDatabase();
  const currentSales = database.sales.filter((sale) => sameStore(sale, current));
  const currentSaleIds = new Set(currentSales.map((sale) => sale.id_venta));
  const currentUserIds = new Set(
    database.users
      .filter((user) => sameStore(user, current))
      .map((user) => user.id_usuario)
  );

  database.stores = database.stores.map((store) =>
    store.id_tienda === current.id_tienda
      ? { ...store, ...backup.store, id_tienda: current.id_tienda }
      : store
  );
  database.suppliers = [
    ...database.suppliers.filter((item) => !sameStore(item, current)),
    ...(backup.suppliers || []),
  ];
  database.customers = [
    ...database.customers.filter((item) => !sameStore(item, current)),
    ...(backup.customers || []),
  ];
  database.products = [
    ...database.products.filter((item) => !sameStore(item, current)),
    ...backup.products,
  ];
  database.sales = [
    ...database.sales.filter((item) => !sameStore(item, current)),
    ...(backup.sales || []),
  ];
  database.saleDetails = [
    ...database.saleDetails.filter(
      (detail) => !currentSaleIds.has(detail.id_venta)
    ),
    ...(backup.saleDetails || []),
  ];
  database.evaluations = [
    ...database.evaluations.filter(
      (evaluation) => !currentUserIds.has(evaluation.id_usuario)
    ),
    ...(backup.evaluations || []),
  ];

  writeDatabase(database);
  return storeData(database, current);
};

export const getSession = () => {
  const id = Number(localStorage.getItem(SESSION_KEY));
  if (!id) return null;
  const user = readDatabase().users.find((item) => item.id_usuario === id);
  return user?.estado === "ACTIVO" ? clone(user) : null;
};

export const setSession = (id) => localStorage.setItem(SESSION_KEY, String(id));
export const clearSession = () => localStorage.removeItem(SESSION_KEY);

const requireSession = () => {
  const user = getSession();
  if (!user) throw localError("Debes iniciar sesión.", 401);
  return user;
};

const requireWrite = () => {
  const user = requireSession();
  if (user.rol === "INVITADO") {
    throw localError("Tu cuenta de invitado solo tiene permisos de lectura.", 403);
  }
  return user;
};

const sameStore = (record, user) => record.id_tienda === user.id_tienda;

export const migrateLegacyPasswords = async () => {
  const database = readDatabase();
  const legacyUsers = database.users.filter(
    (user) => user.password && !user.passwordHash
  );
  if (!legacyUsers.length) return;

  for (const user of legacyUsers) {
    user.passwordHash = await hashPassword(user.password);
    delete user.password;
  }
  writeDatabase(database);
};

export const loginLocal = async ({ email, password }) => {
  await migrateLegacyPasswords();
  const database = readDatabase();
  const user = database.users.find(
    (item) =>
      item.correo.toLowerCase() === String(email || "").trim().toLowerCase()
  );
  if (
    !user ||
    user.estado !== "ACTIVO" ||
    !(await verifyPassword(password, user.passwordHash))
  ) {
    throw localError("Credenciales inválidas o usuario inactivo.", 401);
  }
  setSession(user.id_usuario);
  return { user: clone(withoutCredentials(user)), token: `local-${user.id_usuario}` };
};

export const registerLocal = async (data) => {
  await migrateLegacyPasswords();
  const database = readDatabase();
  const email = String(data.email || "").trim().toLowerCase();
  if (database.users.some((user) => user.correo.toLowerCase() === email)) {
    throw localError("El correo ya está registrado.", 409, {
      email: "Este correo ya está registrado.",
    });
  }
  const storeId = nextId(database.stores, "id_tienda");
  const userId = nextId(database.users, "id_usuario");
  database.stores.push({
    id_tienda: storeId,
    nombre: data.nombre_tienda,
    direccion: data.direccion_tienda,
  });
  database.users.push({
    id_usuario: userId,
    id_tienda: storeId,
    nombre: `${data.nombre} ${data.apellidos}`.trim(),
    correo: email,
    telefono: data.telefono,
    passwordHash: await hashPassword(data.password),
    rol: "ADMINISTRADOR",
    estado: "ACTIVO",
    nivel_acceso: "TOTAL",
    permisos: "ACCESO_GENERAL",
  });
  writeDatabase(database);
  return { id: userId, id_tienda: storeId };
};

export const getProfileLocal = async () => {
  await migrateLegacyPasswords();
  return clone(withoutCredentials(requireSession()));
};

export const listUsersLocal = () => {
  const current = requireSession();
  if (current.rol !== "ADMINISTRADOR") {
    throw localError("Se requiere una cuenta de administrador.", 403);
  }
  return clone(
    readDatabase().users
      .filter((user) => sameStore(user, current))
      .map((user) => {
        return withoutCredentials(user);
      })
  );
};

export const createUserLocal = async (data) => {
  await migrateLegacyPasswords();
  const current = requireWrite();
  if (current.rol !== "ADMINISTRADOR") {
    throw localError("Se requiere una cuenta de administrador.", 403);
  }
  const database = readDatabase();
  const email = String(data.email || data.correo || "").trim().toLowerCase();
  if (database.users.some((user) => user.correo.toLowerCase() === email)) {
    throw localError("El correo ya está registrado.", 409, {
      email: "Este correo ya está registrado.",
    });
  }
  const id = nextId(database.users, "id_usuario");
  database.users.push({
    id_usuario: id,
    id_tienda: current.id_tienda,
    nombre: `${data.nombre || ""} ${data.apellidos || ""}`.trim(),
    correo: email,
    telefono: data.telefono,
    passwordHash: await hashPassword(data.password),
    rol: data.rol || "EMPLEADO",
    estado: data.estado || "ACTIVO",
    tipo_jornada: data.tipo_jornada,
    horario_entrada: data.horario_entrada,
    horario_salida: data.horario_salida,
    nivel_acceso: data.nivel_acceso,
    permisos: data.permisos,
  });
  writeDatabase(database);
  return { id_usuario: id };
};

export const updateUserLocal = async (id, data) => {
  await migrateLegacyPasswords();
  const current = requireWrite();
  const database = readDatabase();
  const index = database.users.findIndex(
    (user) => user.id_usuario === Number(id) && sameStore(user, current)
  );
  if (index < 0) throw localError("Usuario no encontrado.", 404);
  if (current.rol !== "ADMINISTRADOR" && current.id_usuario !== Number(id)) {
    throw localError("No tienes permisos para modificar este usuario.", 403);
  }
  const user = database.users[index];
  const fullName =
    data.nombre && data.apellidos
      ? `${data.nombre} ${data.apellidos}`.trim()
      : data.nombre || user.nombre;
  const passwordHash = data.password
    ? await hashPassword(data.password)
    : user.passwordHash;
  database.users[index] = {
    ...user,
    ...data,
    nombre: fullName,
    correo: data.correo || data.email || user.correo,
    passwordHash,
    id_usuario: user.id_usuario,
    id_tienda: user.id_tienda,
  };
  delete database.users[index].password;
  writeDatabase(database);
  return clone(withoutCredentials(database.users[index]));
};

export const deleteUserLocal = (id) => {
  const current = requireWrite();
  if (current.rol !== "ADMINISTRADOR") {
    throw localError("Se requiere una cuenta de administrador.", 403);
  }
  if (current.id_usuario === Number(id)) {
    throw localError("No puedes eliminar tu propia cuenta.", 400);
  }
  const database = readDatabase();
  database.users = database.users.filter(
    (user) => !(user.id_usuario === Number(id) && sameStore(user, current))
  );
  writeDatabase(database);
  return true;
};

export const listCategoriesLocal = () => clone(readDatabase().categories);

const enrichSupplier = (supplier, database) => ({
  ...supplier,
  nombre_categoria:
    database.categories.find(
      (category) => category.id_categoria === Number(supplier.id_categoria)
    )?.categoria || "Sin categoría",
  total_productos: database.products.filter(
    (product) => product.id_proveedor === supplier.id_proveedor
  ).length,
});

export const listSuppliersLocal = () => {
  const current = requireSession();
  const database = readDatabase();
  return clone(
    database.suppliers
      .filter((supplier) => sameStore(supplier, current))
      .map((supplier) => enrichSupplier(supplier, database))
      .sort((a, b) => b.id_proveedor - a.id_proveedor)
  );
};

export const getSupplierLocal = (id) => {
  const supplier = listSuppliersLocal().find(
    (item) => item.id_proveedor === Number(id)
  );
  if (!supplier) throw localError("Proveedor no encontrado.", 404);
  return supplier;
};

export const createSupplierLocal = (data) => {
  const current = requireWrite();
  const database = readDatabase();
  const id = nextId(database.suppliers, "id_proveedor");
  database.suppliers.push({
    ...data,
    id_proveedor: id,
    id_tienda: current.id_tienda,
    estado: data.estado || "ACTIVO",
  });
  writeDatabase(database);
  return { id_proveedor: id };
};

export const updateSupplierLocal = (id, data) => {
  const current = requireWrite();
  const database = readDatabase();
  const index = database.suppliers.findIndex(
    (supplier) =>
      supplier.id_proveedor === Number(id) && sameStore(supplier, current)
  );
  if (index < 0) throw localError("Proveedor no encontrado.", 404);
  database.suppliers[index] = {
    ...database.suppliers[index],
    ...data,
    id_proveedor: Number(id),
    id_tienda: current.id_tienda,
  };
  writeDatabase(database);
  return clone(database.suppliers[index]);
};

export const deleteSupplierLocal = (id) => {
  const current = requireWrite();
  const database = readDatabase();
  database.suppliers = database.suppliers.filter(
    (supplier) =>
      !(supplier.id_proveedor === Number(id) && sameStore(supplier, current))
  );
  database.products = database.products.map((product) =>
    product.id_proveedor === Number(id)
      ? { ...product, id_proveedor: null }
      : product
  );
  writeDatabase(database);
  return true;
};

const enrichProduct = (product, database) => ({
  ...product,
  proveedor_nombre:
    database.suppliers.find(
      (supplier) => supplier.id_proveedor === Number(product.id_proveedor)
    )?.nombre || "Sin proveedor",
  categoria_nombre:
    database.categories.find(
      (category) => category.id_categoria === Number(product.id_categoria)
    )?.categoria || "Sin categoría",
});

export const listProductsLocal = () => {
  const current = requireSession();
  const database = readDatabase();
  return clone(
    database.products
      .filter((product) => sameStore(product, current))
      .map((product) => enrichProduct(product, database))
      .sort((a, b) => b.id_producto - a.id_producto)
  );
};

export const getProductLocal = (id) => {
  const product = listProductsLocal().find(
    (item) => item.id_producto === Number(id)
  );
  if (!product) throw localError("Producto no encontrado.", 404);
  return product;
};

export const createProductLocal = (data) => {
  const current = requireWrite();
  const database = readDatabase();
  const id = nextId(database.products, "id_producto");
  database.products.push({
    ...data,
    id_producto: id,
    id_tienda: current.id_tienda,
    cantidad: Number(data.cantidad),
    precio_caja: Number(data.precio_caja),
    precio_unitario: Number(data.precio_unitario),
  });
  writeDatabase(database);
  return { id_producto: id };
};

export const updateProductLocal = (id, data) => {
  const current = requireWrite();
  const database = readDatabase();
  const index = database.products.findIndex(
    (product) =>
      product.id_producto === Number(id) && sameStore(product, current)
  );
  if (index < 0) throw localError("Producto no encontrado.", 404);
  database.products[index] = {
    ...database.products[index],
    ...data,
    id_producto: Number(id),
    id_tienda: current.id_tienda,
  };
  writeDatabase(database);
  return clone(database.products[index]);
};

export const deleteProductLocal = (id) => {
  const current = requireWrite();
  const database = readDatabase();
  database.products = database.products.filter(
    (product) =>
      !(product.id_producto === Number(id) && sameStore(product, current))
  );
  writeDatabase(database);
  return true;
};

const customerPurchases = (customer, database) =>
  database.sales
    .filter((sale) => sale.id_cliente === customer.id_cliente)
    .map((sale) => ({
      id: sale.id_venta,
      id_venta: `V-${sale.id_venta}`,
      fecha: sale.fecha_hora,
      total: Number(sale.total),
      estado: sale.estado.toLowerCase(),
      productos: database.saleDetails
        .filter((detail) => detail.id_venta === sale.id_venta)
        .map((detail) => detail.producto_nombre)
        .join(", "),
    }));

export const listCustomersLocal = () => {
  const current = requireSession();
  const database = readDatabase();
  return clone(
    database.customers
      .filter((customer) => sameStore(customer, current))
      .map((customer) => ({
        ...customer,
        compras: customerPurchases(customer, database),
      }))
      .sort((a, b) => b.id_cliente - a.id_cliente)
  );
};

export const getCustomerLocal = (id) => {
  const customer = listCustomersLocal().find(
    (item) => item.id_cliente === Number(id)
  );
  if (!customer) throw localError("Cliente no encontrado.", 404);
  return customer;
};

export const createCustomerLocal = (data) => {
  const current = requireWrite();
  const database = readDatabase();
  const email = String(data.email || data.correo || "").toLowerCase();
  if (
    database.customers.some(
      (customer) => customer.correo.toLowerCase() === email
    )
  ) {
    throw localError("El correo ya está registrado.", 409, {
      email: "Este correo ya está registrado.",
    });
  }
  const id = nextId(database.customers, "id_cliente");
  database.customers.push({
    ...data,
    correo: email,
    id_cliente: id,
    id_tienda: current.id_tienda,
  });
  writeDatabase(database);
  return { id_cliente: id };
};

export const updateCustomerLocal = (id, data) => {
  const current = requireWrite();
  const database = readDatabase();
  const index = database.customers.findIndex(
    (customer) =>
      customer.id_cliente === Number(id) && sameStore(customer, current)
  );
  if (index < 0) throw localError("Cliente no encontrado.", 404);
  database.customers[index] = {
    ...database.customers[index],
    ...data,
    correo: data.email || data.correo || database.customers[index].correo,
    id_cliente: Number(id),
    id_tienda: current.id_tienda,
  };
  writeDatabase(database);
  return clone(database.customers[index]);
};

export const deleteCustomerLocal = (id) => {
  const current = requireWrite();
  const database = readDatabase();
  database.customers = database.customers.filter(
    (customer) =>
      !(customer.id_cliente === Number(id) && sameStore(customer, current))
  );
  writeDatabase(database);
  return true;
};

export const listSalesLocal = () => {
  const current = requireSession();
  return clone(
    readDatabase().sales
      .filter((sale) => sameStore(sale, current))
      .sort((a, b) => b.id_venta - a.id_venta)
  );
};

export const getSaleLocal = (id) => {
  const current = requireSession();
  const database = readDatabase();
  const sale = database.sales.find(
    (item) => item.id_venta === Number(id) && sameStore(item, current)
  );
  if (!sale) throw localError("Venta no encontrada.", 404);
  return clone({
    ...sale,
    detalles: database.saleDetails.filter(
      (detail) => detail.id_venta === sale.id_venta
    ),
  });
};

export const createSaleLocal = (data) => {
  const current = requireWrite();
  const database = readDatabase();
  const customer = database.customers.find(
    (item) =>
      item.id_cliente === Number(data.id_cliente) && sameStore(item, current)
  );
  if (!customer) throw localError("Selecciona un cliente válido.", 400);
  const prepared = data.detalles.map((detail) => {
    const product = database.products.find(
      (item) =>
        item.id_producto === Number(detail.id_producto) &&
        sameStore(item, current)
    );
    if (!product || product.cantidad < Number(detail.cantidad)) {
      throw localError(
        `No hay existencias suficientes de ${product?.nombre || "un producto"}.`,
        400
      );
    }
    return { product, quantity: Number(detail.cantidad) };
  });
  const saleId = nextId(database.sales, "id_venta");
  const total = prepared.reduce(
    (sum, item) => sum + item.quantity * Number(item.product.precio_unitario),
    0
  );
  database.sales.push({
    id_venta: saleId,
    id_tienda: current.id_tienda,
    id_cliente: customer.id_cliente,
    id_usuario: current.id_usuario,
    cliente_nombre: customer.nombre,
    vendedor_nombre: current.nombre,
    metodo_pago: data.metodo_pago,
    total,
    estado: "COMPLETADA",
    fecha_hora: new Date().toISOString(),
  });
  for (const item of prepared) {
    item.product.cantidad -= item.quantity;
    database.saleDetails.push({
      id_detalle: nextId(database.saleDetails, "id_detalle"),
      id_venta: saleId,
      id_producto: item.product.id_producto,
      producto_nombre: item.product.nombre,
      cantidad: item.quantity,
      precio_unitario_venta: Number(item.product.precio_unitario),
      subtotal: item.quantity * Number(item.product.precio_unitario),
    });
  }
  writeDatabase(database);
  return { id_venta: saleId, total };
};

export const cancelSaleLocal = (id) => {
  const current = requireWrite();
  const database = readDatabase();
  const sale = database.sales.find(
    (item) => item.id_venta === Number(id) && sameStore(item, current)
  );
  if (!sale) throw localError("Venta no encontrada.", 404);
  if (sale.estado === "CANCELADA") {
    throw localError("La venta ya estaba cancelada.", 400);
  }
  sale.estado = "CANCELADA";
  for (const detail of database.saleDetails.filter(
    (item) => item.id_venta === sale.id_venta
  )) {
    const product = database.products.find(
      (item) => item.id_producto === detail.id_producto
    );
    if (product) product.cantidad += Number(detail.cantidad);
  }
  writeDatabase(database);
  return true;
};

export const createEvaluationLocal = (data) => {
  const current = requireWrite();
  const database = readDatabase();
  const id = nextId(database.evaluations, "id_evaluacion");
  database.evaluations.push({
    id_evaluacion: id,
    id_usuario: current.id_usuario,
    autor: current.nombre,
    calificacion: Number(data.calificacion),
    comentario: data.comentario,
    estado: "APROBADA",
    fecha_creacion: new Date().toISOString(),
  });
  writeDatabase(database);
  return { id_evaluacion: id };
};

export const listPublicEvaluationsLocal = () =>
  clone(
    readDatabase().evaluations
      .filter(
        (evaluation) =>
          evaluation.estado === "APROBADA" && evaluation.calificacion >= 4
      )
      .sort(
        (a, b) => new Date(b.fecha_creacion) - new Date(a.fecha_creacion)
      )
      .slice(0, 6)
      .map((evaluation) => ({
        ...evaluation,
        iniciales: evaluation.autor
          .split(" ")
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        empresa: "Scynara Demo · almacenamiento local",
      }))
  );
