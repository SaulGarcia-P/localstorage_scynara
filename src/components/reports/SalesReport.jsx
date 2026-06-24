import KpiCard from "./KpiCard";
import ReportChart from "./ReportChart";
import { DollarSign, ShoppingCart, TrendingUp, Receipt } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import useLocalDatabase from "../../hooks/useLocalDatabase";

const RANK_CLASS = ["gold", "silver", "bronze"];
const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export default function SalesReport() {
  const { user } = useAuth();
  const database = useLocalDatabase();
  const sales = database.sales.filter(
    (sale) => sale.id_tienda === user?.id_tienda
  );
  const completed = sales.filter((sale) => sale.estado !== "CANCELADA");
  const totalSales = completed.reduce(
    (sum, sale) => sum + Number(sale.total),
    0
  );
  const average = completed.length ? totalSales / completed.length : 0;

  const ventasPorDia = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    return {
      name: dayNames[date.getDay()],
      total: completed
        .filter((sale) => sale.fecha_hora.slice(0, 10) === key)
        .reduce((sum, sale) => sum + Number(sale.total), 0),
    };
  });

  const productTotals = {};
  for (const detail of database.saleDetails) {
    const sale = completed.find((item) => item.id_venta === detail.id_venta);
    if (!sale) continue;
    const current = productTotals[detail.producto_nombre] || {
      nombre: detail.producto_nombre,
      ventas: 0,
      total: 0,
    };
    current.ventas += Number(detail.cantidad);
    current.total += Number(detail.subtotal);
    productTotals[detail.producto_nombre] = current;
  }
  const topProducts = Object.values(productTotals)
    .sort((a, b) => b.ventas - a.ventas)
    .slice(0, 5);

  return (
    <>
      <div className="kpi-grid">
        <KpiCard icon={<DollarSign size={16} />} iconBg="rgba(16,185,129,0.12)" iconColor="#10b981" num={`$${totalSales.toLocaleString("es-MX")}`} label="Ingresos totales" sub="Ventas completadas" />
        <KpiCard icon={<ShoppingCart size={16} />} iconBg="rgba(99,102,241,0.12)" iconColor="#6366f1" num={completed.length} label="Ventas realizadas" sub="Tickets procesados" />
        <KpiCard icon={<TrendingUp size={16} />} iconBg="rgba(245,158,11,0.12)" iconColor="#f59e0b" num={`$${average.toFixed(2)}`} label="Ticket promedio" sub="Por venta" />
        <KpiCard icon={<Receipt size={16} />} iconBg="rgba(248,113,113,0.12)" iconColor="#f87171" num={sales.length - completed.length} label="Ventas canceladas" sub="Histórico local" />
      </div>

      <ReportChart title="Ventas de los últimos 7 días" sub="Ingresos registrados por día" data={ventasPorDia} dataKey="total" color="#10b981" prefix="$" />

      <div className="chart-card">
        <div className="chart-card-header">
          <div>
            <div className="chart-card-title">Productos más vendidos</div>
            <div className="chart-card-sub">Información calculada desde las ventas locales</div>
          </div>
        </div>
        <div className="r-table-wrap">
          <table className="r-table">
            <thead><tr><th>#</th><th>Producto</th><th>Unidades</th><th>Total generado</th></tr></thead>
            <tbody>
              {topProducts.map((product, index) => (
                <tr key={product.nombre}>
                  <td><span className={`r-rank ${RANK_CLASS[index] || ""}`}>{index + 1}</span></td>
                  <td className="num">{product.nombre}</td>
                  <td>{product.ventas} uds.</td>
                  <td className="num">${product.total.toLocaleString("es-MX")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
