import KpiCard from "./KpiCard";
import ReportChart from "./ReportChart";
import { Package, AlertTriangle, Boxes, ArrowDownCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import useLocalDatabase from "../../hooks/useLocalDatabase";

export default function InventoryReport() {
  const { user } = useAuth();
  const database = useLocalDatabase();
  const products = database.products.filter(
    (product) => product.id_tienda === user?.id_tienda
  );
  const lowStock = products
    .filter((product) => Number(product.cantidad) <= 15)
    .sort((a, b) => a.cantidad - b.cantidad)
    .slice(0, 5);
  const totalUnits = products.reduce(
    (sum, product) => sum + Number(product.cantidad),
    0
  );
  const inventoryValue = products.reduce(
    (sum, product) =>
      sum + Number(product.cantidad) * Number(product.precio_unitario),
    0
  );
  const categoryValues = database.categories
    .map((category) => ({
      name: category.categoria,
      valor: products
        .filter(
          (product) => Number(product.id_categoria) === category.id_categoria
        )
        .reduce(
          (sum, product) =>
            sum + Number(product.cantidad) * Number(product.precio_unitario),
          0
        ),
    }))
    .filter((category) => category.valor > 0);

  return (
    <>
      <div className="kpi-grid">
        <KpiCard icon={<Package size={16} />} iconBg="rgba(245,158,11,0.12)" iconColor="#f59e0b" num={products.length} label="Productos en catálogo" sub="Registros activos" />
        <KpiCard icon={<Boxes size={16} />} iconBg="rgba(16,185,129,0.12)" iconColor="#10b981" num={`$${inventoryValue.toLocaleString("es-MX")}`} label="Valor del inventario" sub={`${totalUnits} unidades`} />
        <KpiCard icon={<AlertTriangle size={16} />} iconBg="rgba(248,113,113,0.12)" iconColor="#f87171" num={lowStock.length} label="Productos con stock bajo" sub="15 unidades o menos" />
        <KpiCard icon={<ArrowDownCircle size={16} />} iconBg="rgba(99,102,241,0.12)" iconColor="#6366f1" num={products.filter((product) => Number(product.cantidad) === 0).length} label="Sin existencias" sub="Requieren reabastecimiento" />
      </div>

      <div className="report-grid-2">
        <div className="chart-card">
          <div className="chart-card-header">
            <div><div className="chart-card-title">⚠ Productos con bajo stock</div><div className="chart-card-sub">Requieren atención</div></div>
          </div>
          {lowStock.map((product) => {
            const percentage = Math.min(100, Math.round((product.cantidad / 20) * 100));
            return (
              <div className="stock-alert-row" key={product.id_producto}>
                <span className="stock-name">{product.nombre}</span>
                <div className="stock-bar-wrap"><div className="stock-bar" style={{ width: `${percentage}%`, background: percentage < 40 ? "#f87171" : "#f59e0b" }} /></div>
                <span className={`stock-count ${percentage < 40 ? "stock-critical" : "stock-warning"}`}>{product.cantidad} uds.</span>
              </div>
            );
          })}
        </div>
        <ReportChart title="Valor por categoría" sub="Distribución actual del inventario" data={categoryValues} dataKey="valor" color="#f59e0b" prefix="$" allowToggle={false} />
      </div>
    </>
  );
}
