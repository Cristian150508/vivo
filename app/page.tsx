"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const entregas = [
  { id: 301, transportadora: "RotaMax", atraso: 4, regiao: "Norte" },
  { id: 302, transportadora: "ViaCargo", atraso: 0, regiao: "Sul" },
  { id: 303, transportadora: "FlashLog", atraso: 5, regiao: "Norte" },
  { id: 304, transportadora: "RotaMax", atraso: 0, regiao: "Centro-Oeste" },
  { id: 305, transportadora: "ViaCargo", atraso: 4, regiao: "Nordeste" },
  { id: 306, transportadora: "FlashLog", atraso: 7, regiao: "Sudeste" },
  { id: 307, transportadora: "RotaMax", atraso: 3, regiao: "Sul" },
  { id: 308, transportadora: "ViaCargo", atraso: 1, regiao: "Nordeste" },
  { id: 309, transportadora: "FlashLog", atraso: 0, regiao: "Sudeste" },
  { id: 310, transportadora: "ViaCargo", atraso: 4, regiao: "Centro-Oeste" },
  { id: 311, transportadora: "RotaMax", atraso: 6, regiao: "Norte" },
  { id: 312, transportadora: "FlashLog", atraso: 2, regiao: "Sul" },
  { id: 313, transportadora: "ViaCargo", atraso: 0, regiao: "Sudeste" },
  { id: 314, transportadora: "RotaMax", atraso: 8, regiao: "Nordeste" },
  { id: 315, transportadora: "FlashLog", atraso: 3, regiao: "Centro-Oeste" },
];

const transportadoras = ["Todas", "RotaMax", "ViaCargo", "FlashLog"];
const regioes = ["Todas", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];
const statusOptions = ["Todos", "Atrasadas", "No prazo"];
const colors = ["#22c55e", "#f59e0b", "#ef4444", "#0ea5e9", "#a855f7"];

export default function Dashboard() {
  const [transportadora, setTransportadora] = useState("Todas");
  const [regiao, setRegiao] = useState("Todas");
  const [status, setStatus] = useState("Todos");

  const filtroAtivo = transportadora !== "Todas" || regiao !== "Todas" || status !== "Todos";

  const entregasFiltradas = useMemo(() => {
    return entregas.filter((entrega) => {
      const matchTransportadora = transportadora === "Todas" || entrega.transportadora === transportadora;
      const matchRegiao = regiao === "Todas" || entrega.regiao === regiao;
      const matchStatus =
        status === "Todos" ||
        (status === "Atrasadas" && entrega.atraso > 0) ||
        (status === "No prazo" && entrega.atraso === 0);
      return matchTransportadora && matchRegiao && matchStatus;
    });
  }, [transportadora, regiao, status]);

  const total = entregas.length;
  const atrasadas = entregas.filter((e) => e.atraso > 0).length;
  const pontuais = total - atrasadas;
  const taxaSLA = ((pontuais / total) * 100).toFixed(0);
  const maiorAtraso = Math.max(...entregas.map((item) => item.atraso));
  const maiorProblema = entregas
    .filter((item) => item.atraso > 0)
    .sort((a, b) => b.atraso - a.atraso)
    .slice(0, 3);

  const atrasoPorTransportadora = transportadoras
    .slice(1)
    .map((nome) => {
      const itens = entregas.filter((item) => item.transportadora === nome);
      const atrasos = itens.filter((item) => item.atraso > 0).length;
      const media = itens.length ? itens.reduce((sum, item) => sum + item.atraso, 0) / itens.length : 0;
      return {
        transportadora: nome,
        entregas: itens.length,
        atrasadas: atrasos,
        mediaAtraso: Number(media.toFixed(1)),
      };
    });

  const atrasoPorRegiao = regioes
    .slice(1)
    .map((nome) => {
      const itens = entregas.filter((item) => item.regiao === nome);
      return {
        regiao: nome,
        atrasadas: itens.filter((item) => item.atraso > 0).length,
        total: itens.length,
      };
    });

  const chartRegiao = atrasoPorRegiao.map((item, index) => ({
    name: item.regiao,
    atrasadas: item.atrasadas,
    total: item.total,
    fill: colors[index % colors.length],
  }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-6 py-8">
      <div className="mb-6 rounded-3xl bg-slate-800/95 p-6 shadow-2xl shadow-slate-900/50 backdrop-blur-xl">
        <h1 className="text-4xl font-bold tracking-tight text-cyan-300">Dashboard de Entregas Atrasadas</h1>
        <p className="mt-2 max-w-3xl text-slate-300">
          Monitoramento operacional com indicadores de atraso, comparação entre transportadoras, análise por região e ranking de prioridades.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_1fr]">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Total Entregas</p>
            <p className="mt-4 text-4xl font-semibold text-white">{total}</p>
            <p className="mt-2 text-slate-400">Base de entregas registradas</p>
          </div>
          <div className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Entregas Atrasadas</p>
            <p className="mt-4 text-4xl font-semibold text-rose-400">{atrasadas}</p>
            <p className="mt-2 text-slate-400">Impacto operacional prioritário</p>
          </div>
          <div className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">SLA de Pontualidade</p>
            <p className="mt-4 text-4xl font-semibold text-emerald-400">{taxaSLA}%</p>
            <p className="mt-2 text-slate-400">Percentual de entregas no prazo</p>
          </div>
          <div className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Maior Atraso</p>
            <p className="mt-4 text-4xl font-semibold text-orange-400">{maiorAtraso} dias</p>
            <p className="mt-2 text-slate-400">Caso crítico de análise</p>
          </div>
        </section>

        <section className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Filtros ativos</p>
              <p className="mt-1 text-lg font-semibold text-white">{filtroAtivo ? "Personalizado" : "Visão geral"}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="space-y-2 text-sm text-slate-300">
                Transportadora
                <select
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
                  value={transportadora}
                  onChange={(event) => setTransportadora(event.target.value)}
                >
                  {transportadoras.map((nome) => (
                    <option key={nome} value={nome}>{nome}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                Região
                <select
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
                  value={regiao}
                  onChange={(event) => setRegiao(event.target.value)}
                >
                  {regioes.map((nome) => (
                    <option key={nome} value={nome}>{nome}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                Status
                <select
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                >
                  {statusOptions.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-700 bg-slate-900/80 p-4 text-slate-200">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Entregas após aplicação do filtro</p>
            <p className="mt-3 text-3xl font-semibold">{entregasFiltradas.length}</p>
            <p className="mt-1 text-slate-400">Linhas disponíveis para análise dinâmica</p>
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Atrasos por Transportadora</h2>
              <p className="mt-1 text-slate-400">Comparação de desempenho e priorização de parceiros.</p>
            </div>
            <p className="rounded-full bg-rose-500/15 px-4 py-2 text-sm text-rose-200">{atrasadas > 4 ? "Alerta crítico: volume alto" : "Operação estável"}</p>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={atrasoPorTransportadora} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="transportadora" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: 16, border: "1px solid #334155" }} />
              <Legend wrapperStyle={{ color: "#cbd5e1" }} />
              <Bar dataKey="atrasadas" name="Atrasadas" fill="#f97316" radius={[8, 8, 0, 0]} />
              <Bar dataKey="mediaAtraso" name="Média atraso" fill="#38bdf8" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>

        <article className="grid gap-6 rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
          <div>
            <h2 className="text-xl font-semibold text-white">Análise por Região</h2>
            <p className="mt-1 text-slate-400">Identificação das áreas com mais entregas atrasadas.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {atrasoPorRegiao.map((item) => (
              <div key={item.regiao} className="rounded-3xl bg-slate-900 p-4">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.regiao}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{item.atrasadas}</p>
                <p className="mt-1 text-slate-400">de {item.total} entregas</p>
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={chartRegiao} dataKey="atrasadas" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4}>
                {chartRegiao.map((entry, index) => (
                  <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: 16, border: "1px solid #334155" }} />
            </PieChart>
          </ResponsiveContainer>
        </article>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <section className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
          <h2 className="text-xl font-semibold text-white">Principais problemas operacionais</h2>
          <p className="mt-1 text-slate-400">Ranking de entregas com maior atraso para priorização imediata.</p>
          <div className="mt-6 space-y-4">
            {maiorProblema.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-3xl border border-slate-700 bg-slate-900 p-4">
                <div>
                  <p className="text-sm text-slate-400">Entrega #{item.id}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{item.transportadora} — {item.regiao}</p>
                </div>
                <div className="rounded-3xl bg-rose-500/20 px-4 py-2 text-right text-sm text-rose-200">
                  <p>Atraso</p>
                  <p className="text-2xl font-semibold">{item.atraso}d</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-slate-800 p-5 shadow-xl shadow-slate-900/40">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Tabela de Entregas</h2>
              <p className="mt-1 text-slate-400">Visualização dinâmica das entregas filtradas.</p>
            </div>
            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm text-cyan-200">{entregasFiltradas.filter((item) => item.atraso > 0).length} atrasadas</span>
          </div>

          <div className="mt-5 overflow-x-auto rounded-3xl border border-slate-700 bg-slate-950/90">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Transportadora</th>
                  <th className="px-4 py-3">Região</th>
                  <th className="px-4 py-3">Atraso</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {entregasFiltradas.map((item) => (
                  <tr key={item.id} className={item.atraso > 0 ? "border-t border-slate-700 bg-rose-500/5" : "border-t border-slate-700 bg-slate-950/80"}>
                    <td className="px-4 py-3">{item.id}</td>
                    <td className="px-4 py-3">{item.transportadora}</td>
                    <td className="px-4 py-3">{item.regiao}</td>
                    <td className="px-4 py-3 font-semibold text-white">{item.atraso}d</td>
                    <td className="px-4 py-3">
                      <span className={item.atraso > 0 ? "inline-flex rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-200" : "inline-flex rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200"}>
                        {item.atraso > 0 ? "Atrasada" : "No prazo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}