import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Database,
  Download,
  FileUp,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";
import Sidebar from "../../components/sidebar/Sidebar";
import Toast from "../../components/inventory/Toast";
import { useAuth } from "../../context/AuthContext";
import useLocalDatabase from "../../hooks/useLocalDatabase";
import {
  exportDatabase,
  importDatabase,
  resetDatabase,
} from "../../services/localDatabase";
import "./LocalData.css";

const downloadBackup = () => {
  const blob = new Blob([JSON.stringify(exportDatabase(), null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `scynara-local-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

export default function LocalData() {
  const database = useLocalDatabase();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const fileInput = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const storeUsers = database.users.filter(
    (item) => item.id_tienda === user?.id_tienda
  );
  const userIds = new Set(storeUsers.map((item) => item.id_usuario));
  const counts = [
    ["Usuarios", storeUsers.length],
    [
      "Clientes",
      database.customers.filter((item) => item.id_tienda === user?.id_tienda)
        .length,
    ],
    [
      "Proveedores",
      database.suppliers.filter((item) => item.id_tienda === user?.id_tienda)
        .length,
    ],
    [
      "Productos",
      database.products.filter((item) => item.id_tienda === user?.id_tienda)
        .length,
    ],
    [
      "Ventas",
      database.sales.filter((item) => item.id_tienda === user?.id_tienda)
        .length,
    ],
    [
      "Evaluaciones",
      database.evaluations.filter((item) => userIds.has(item.id_usuario))
        .length,
    ],
  ];

  const handleImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      importDatabase(JSON.parse(await file.text()));
      setToast("Respaldo importado correctamente");
    } catch (error) {
      setToast(error.message || "No se pudo importar el respaldo");
    } finally {
      event.target.value = "";
    }
  };

  const handleReset = () => {
    if (
      !window.confirm(
        "Se reemplazarán únicamente los datos de tu tienda. Las demás tiendas y sus usuarios no se modificarán. ¿Continuar?"
      )
    ) {
      return;
    }
    resetDatabase();
    logout();
    navigate("/login");
  };

  return (
    <div className="dash">
      {sidebarOpen && (
        <div className="sb-overlay" onClick={() => setSidebarOpen(false)} />
      )}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="local-data-main">
        <button
          className="sb-menu-btn"
          onClick={() => setSidebarOpen(true)}
          title="Abrir menú"
        >
          ☰
        </button>

        <div className="local-data-header">
          <div>
            <span>ALMACENAMIENTO DEL NAVEGADOR</span>
            <h1>Base de datos local</h1>
            <p>
              Administra el respaldo utilizado por esta instalación de
              Scynara.
            </p>
          </div>
          <Database size={34} />
        </div>

        <div className="local-data-grid">
          {counts.map(([label, value]) => (
            <div className="local-count-card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <section className="local-data-panel">
          <div className="local-panel-title">
            <ShieldCheck size={18} />
            <div>
              <h2>Respaldo y restauración</h2>
              <p>
                El respaldo incluye únicamente los datos de tu tienda y
                nunca incluye contraseñas ni hashes.
              </p>
            </div>
          </div>

          <div className="local-actions">
            <button onClick={downloadBackup}>
              <Download size={16} />
              Exportar JSON
            </button>
            <button onClick={() => fileInput.current?.click()}>
              <FileUp size={16} />
              Importar respaldo
            </button>
            <button className="danger" onClick={handleReset}>
              <RefreshCcw size={16} />
              Restaurar demostración
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json"
              hidden
              onChange={handleImport}
            />
          </div>
        </section>

        <section className="local-data-panel">
          <div className="local-panel-title">
            <Database size={18} />
            <div>
              <h2>Cómo funciona</h2>
              <p>
                Cada alta, consulta, modificación, eliminación, venta y
                cancelación actualiza una estructura relacional guardada en
                localStorage.
              </p>
            </div>
          </div>
          <code>scynara_local_database_v1</code>
        </section>
      </main>

      <Toast message={toast} onHide={() => setToast("")} />
    </div>
  );
}
