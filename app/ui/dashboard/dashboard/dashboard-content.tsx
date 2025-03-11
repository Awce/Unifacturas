"use client";

import Card from "@/app/components/Card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { date: "1 mar", current: 0, previous: 0 },
  { date: "5 mar", current: 0, previous: 0 },
  { date: "10 mar", current: 0, previous: 0 },
  { date: "15 mar", current: 0, previous: 0 },
  { date: "20 mar", current: 0, previous: 0 },
  { date: "25 mar", current: 0, previous: 0 },
  { date: "31 mar", current: 0, previous: 0 }
];

export default function DashboardContent() {
  return (
    <div className="grid gap-6 p-6">
      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <MetricCard title="Cuentas por cobrar" amount="$0.00" details={["Vigentes: $0.00", "Vencidas: $0.00"]} />
        <MetricCard title="Cuentas por pagar" amount="$0.00" details={["Vigentes: $0.00", "Vencidas: $0.00"]} />
        <MetricCard title="Impuestos en venta" amount="$0.00" />
        <MetricCard title="Productos vendidos" amount="0" />
        <MetricCard title="Devoluciones de clientes" amount="$0.00" subtitle="Incluye impuestos" />
        <MetricCard title="Clientes con ventas" amount="0" />
      </div>

      {/* Gráfica de ventas */}
      <Card className="p-4">
        <h3 className="text-lg font-semibold text-indigo-700">Total de ventas</h3>
        <p className="text-sm text-gray-600">La gráfica muestra el valor de tus ventas con impuestos incluidos.</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="date" stroke="#6366F1" />
              <YAxis stroke="#6366F1" />
              <Tooltip />
              <Line type="monotone" dataKey="current" stroke="#6366F1" strokeWidth={2} />
              <Line type="monotone" dataKey="previous" stroke="#22C55E" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

// Componente de tarjeta de métricas con tipos en TypeScript
interface MetricCardProps {
  title: string;
  amount: string | number;
  subtitle?: string;
  details?: string[];
}

const MetricCard: React.FC<MetricCardProps> = ({ title, amount, subtitle, details = [] }) => {
  return (
    <Card className="p-4 border border-gray-200 rounded-lg shadow-sm">
      <h4 className="text-indigo-600 font-semibold">{title}</h4>
      <p className="text-2xl font-bold">{amount}</p>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      {details.length > 0 && (
        <div className="mt-2 text-sm text-gray-500">
          {details.map((detail, index) => (
            <p key={index}>{detail}</p>
          ))}
        </div>
      )}
    </Card>
  );
};
