import KpiCard from "./KpiCard";
import ReportChart from "./ReportChart";
import { Truck, Package, DollarSign, CheckCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import useLocalDatabase from "../../hooks/useLocalDatabase";

const RANK_CLASS = ["gold", "silver", "bronze"];

export default function SuppliersReport() {
  const { user } = useAuth();
  const database = useLocalDatabase();
  const suppliers = database.suppliers.filter(
    (supplier) => supplier.id_tienda === user?.id_tienda
  );
  const summary = suppliers
    .map((supplier) => {
      const products = database.products.filter(
        (product) => product.id_proveedor === supplier.id_proveedor
      );
      const value = products.reduce(
        (sum, product) =>
          sum + Number(product.cantidad) * Number(product.precio_unitario),
        0
      );
      return {
        nombre: supplier.nombre,
        categoria:
          database.categories.find(
            (category) => category.id_categoria === supplier.id_categoria
          )?.categoria || "Sin categoría",
        productos: products.length,
        valor: value,
      };
    })
    .sort((a, b) => b.valor - a.valor);
  const totalValue = summary.reduce((sum, item) => sum + item.valor, 0);
  const chart = summary.slice(0, 5).map((item) => ({
    name: item.nombre.split(" ").slice(0, 2).join(" "),
    valor: item.valor,
  }));

  return (
    <>
      <div className="kpi-grid">
        <KpiCard icon={<Truck size={16} />} iconBg="rgba(14,165,233,0.12)" iconColor="#0ea5e9" num={suppliers.filter((supplier) => supplier.estado === "ACTIVO").length} label="Proveedores activos" sub="Disponibles actualmente" />
        <KpiCard icon={<DollarSign size={16} />} iconBg="rgba(16,185,129,0.12)" iconColor="#10b981" num={`$${totalValue.toLocaleString("es-MX")}`} label="Valor suministrado" sub="Inventario relacionado" />
        <KpiCard icon={<Package size={16} />} iconBg="rgba(245,158,11,0.12)" iconColor="#f59e0b" num={database.products.filter((product) => product.id_tienda === user?.id_tienda).length} label="Productos relacionados" sub="Catálogo total" />
        <KpiCard icon={<CheckCircle size={16} />} iconBg="rgba(52,211,153,0.12)" iconColor="#34d399" num={`${suppliers.length ? Math.round((suppliers.filter((supplier) => supplier.estado === "ACTIVO").length / suppliers.length) * 100) : 0}%`} label="Disponibilidad" sub="Proveedores activos" />
      </div>
      <ReportChart title="Valor por proveedor" sub="Inventario relacionado" data={chart} dataKey="valor" color="#0ea5e9" prefix="$" />
      <div className="chart-card">
        <div className="chart-card-header"><div><div className="chart-card-title">Detalle por proveedor</div><div className="chart-card-sub">Productos y valor actual</div></div></div>
        <div className="r-table-wrap">
          <table className="r-table">
            <thead><tr><th>#</th><th>Proveedor</th><th>Categoría</th><th>Productos</th><th>Valor relacionado</th></tr></thead>
            <tbody>
              {summary.slice(0, 5).map((supplier, index) => (
                <tr key={supplier.nombre}>
                  <td><span className={`r-rank ${RANK_CLASS[index] || ""}`}>{index + 1}</span></td>
                  <td className="num">{supplier.nombre}</td>
                  <td className="muted">{supplier.categoria}</td>
                  <td>{supplier.productos}</td>
                  <td className="num">${supplier.valor.toLocaleString("es-MX")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
