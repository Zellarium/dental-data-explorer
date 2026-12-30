import { memo, useMemo, useState } from "react";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { dentalDataset } from "../../data/dataset";
import { filterCases } from "../../utils/case-utils";

import {
  getDiagnosisDistribution,
  getModalityAvailability,
  getCompletenessDistribution,
  getSplitDistribution,
} from "../../utils/statistics";

import "./Analytics.css";

const SPLIT_COLORS = {
  train: "#24704b",
  validation: "#76a88b",
  test: "#374151",
};

/** Отображает неизменяемое распределение всего датасета. */
const DatasetSplitChart = memo(function DatasetSplitChart() {
  const splitDistribution = useMemo(
    () =>
      getSplitDistribution(dentalDataset).map((item) => ({
        ...item,
        fill: SPLIT_COLORS[item.name],
      })),
    [],
  );

  return (
    <article className="panel chart-panel">
      <h2>Распределение всего датасета</h2>

      <div className="chart-scroll">
        <div className="chart-frame">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={splitDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={95}
              />

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <p className="chart-note">
        Распределение по выборкам независимо от выбранного фильтра.
      </p>
    </article>
  );
});

/** Отображает мемоизированную статистику датасета. */
export default function Analytics() {
  const [selectedSplit, setSelectedSplit] = useState("all");

  const cases = useMemo(
    () =>
      filterCases(dentalDataset, {
        query: "",
        diagnosis: "all",
        split: selectedSplit,
        modality: "all",
      }),
    [selectedSplit],
  );

  const diagnosisDistribution = useMemo(
    () => getDiagnosisDistribution(cases),
    [cases],
  );

  const modalityAvailability = useMemo(
    () => getModalityAvailability(cases),
    [cases],
  );

  const completenessDistribution = useMemo(
    () => getCompletenessDistribution(cases),
    [cases],
  );

  const completeCases =
    completenessDistribution.find((item) => item.name === "3/3")?.value ?? 0;

  const completenessPercentage =
    cases.length > 0
      ? ((completeCases / cases.length) * 100).toFixed(1)
      : "0.0";

  return (
    <section>
      <div className="analytics-header">
        <div className="page-heading">
          <h1>Аналитика датасета</h1>
          <p>Распределение диагнозов и оценка полноты данных</p>
        </div>

        <label className="analytics-filter">
          Выборка
          <select
            value={selectedSplit}
            onChange={(event) => setSelectedSplit(event.target.value)}
          >
            <option value="all">Все выборки</option>
            <option value="train">Train</option>
            <option value="validation">Validation</option>
            <option value="test">Test</option>
          </select>
        </label>
      </div>

      <div className="analytics-summary">
        <article className="stat-card">
          <span>Клинические случаи</span>
          <strong>{cases.length}</strong>
        </article>

        <article className="stat-card">
          <span>Полные записи</span>
          <strong>{completeCases}</strong>
        </article>

        <article className="stat-card">
          <span>Доля полных записей</span>
          <strong className="positive">{completenessPercentage}%</strong>
        </article>
      </div>

      <div className="analytics-grid">
        <article className="panel chart-panel">
          <h2>Распределение диагнозов</h2>

          <div className="chart-scroll">
            <div className="chart-frame">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={diagnosisDistribution}
                  layout="vertical"
                  margin={{ right: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />

                  <XAxis type="number" allowDecimals={false} />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={190}
                    tick={{ fontSize: 12 }}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    name="Количество случаев"
                    fill="#24704b"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <p className="chart-note">
            Один случай может содержать несколько диагнозов.
          </p>
        </article>

        <article className="panel chart-panel">
          <h2>Доступность модальностей</h2>

          <div className="chart-scroll">
            <div className="chart-frame">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={modalityAvailability}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />

                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />

                  <Tooltip />
                  <Legend />

                  <Bar
                    dataKey="available"
                    name="Присутствует"
                    stackId="total"
                    fill="#24704b"
                  />

                  <Bar
                    dataKey="missing"
                    name="Отсутствует"
                    stackId="total"
                    fill="#dce3de"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </article>

        <article className="panel chart-panel">
          <h2>Полнота клинических случаев</h2>

          <div className="chart-scroll">
            <div className="chart-frame">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={completenessDistribution}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />

                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    name="Количество случаев"
                    fill="#24704b"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <p className="chart-note">
            Количество доступных модальностей из трёх.
          </p>
        </article>

        <DatasetSplitChart />
      </div>
    </section>
  );
}
