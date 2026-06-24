import KpiCard from "./KpiCard";
import ReportChart from "./ReportChart";
import { Users, UserCheck, Star, CreditCard } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import useLocalDatabase from "../../hooks/useLocalDatabase";

const RANK_CLASS = ["gold", "silver", "bronze"];

export default function ClientsReport() {
  const { user } = useAuth();
  const database = useLocalDatabase();
  const clients = database.customers.filter(
    (client) => client.id_tienda === user?.id_tienda
  );
  const completedSales = database.sales.filter(
    (sale) =>
      sale.id_tienda === user?.id_tienda && sale.estado === "COMPLETADA"
  );
  const clientSummary = clients
    .map((client) => {
      const sales = completedSales.filter(
        (sale) => sale.id_cliente === client.id_cliente
      );
      const total = sales.reduce((sum, sale) => sum + Number(sale.total), 0);
      return {
        nombre: client.nombre,
        compras: sales.length,
        total,
        ticket: sales.length ? total / sales.length : 0,
      };
    })
    .sort((a, b) => b.total - a.total);
  const activeClients = clientSummary.filter((client) => client.compras > 0);
  const totalRevenue = completedSales.reduce(
    (sum, sale) => sum + Number(sale.total),
    0
  );
  const purchasesByMonth = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - index));
    return {
      name: date.toLocaleDateString("es-MX", { month: "short" }),
      compras: completedSales.filter((sale) => {
        const saleDate = new Date(sale.fecha_hora);
        return (
          saleDate.getMonth() === date.getMonth() &&
          saleDate.getFullYear() === date.getFullYear()
        );
      }).length,
    };
  });

  return (
    <>
      <div className="kpi-grid">
        <KpiCard icon={<Users size={16} />} iconBg="rgba(124,58,237,0.12)" iconColor="#7c3aed" num={clients.length} label="Clientes registrados" sub="Total local" />
        <KpiCard icon={<UserCheck size={16} />} iconBg="rgba(16,185,129,0.12)" iconColor="#10b981" num={activeClients.length} label="Clientes con compras" sub="Histórico registrado" />
        <KpiCard icon={<CreditCard size={16} />} iconBg="rgba(245,158,11,0.12)" iconColor="#f59e0b" num={`$${completedSales.length ? (totalRevenue / completedSales.length).toFixed(2) : "0.00"}`} label="Ticket promedio" sub="Por venta" />
        <KpiCard icon={<Star size={16} />} iconBg="rgba(248,113,113,0.12)" iconColor="#f87171" num={clients.length ? (completedSales.length / clients.length).toFixed(1) : 0} label="Compras promedio" sub="Por cliente" />
      </div>
      <ReportChart title="Compras por mes" sub="Número de tickets registrados" data={purchasesByMonth} dataKey="compras" color="#7c3aed" />
      <div className="chart-card">
        <div className="chart-card-header"><div><div className="chart-card-title">Top clientes</div><div className="chart-card-sub">Por gasto acumulado</div></div></div>
        <div className="r-table-wrap">
          <table className="r-table">
            <thead><tr><th>#</th><th>Cliente</th><th>Compras</th><th>Ticket prom.</th><th>Total gastado</th></tr></thead>
            <tbody>
              {clientSummary.slice(0, 5).map((client, index) => (
                <tr key={client.nombre}>
                  <td><span className={`r-rank ${RANK_CLASS[index] || ""}`}>{index + 1}</span></td>
                  <td className="num">{client.nombre}</td>
                  <td className="muted">{client.compras} compras</td>
                  <td>${client.ticket.toFixed(2)}</td>
                  <td className="num">${client.total.toLocaleString("es-MX")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
