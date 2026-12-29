import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/layout/Layout";
import Dashboard from "./features/dashboard/Dashboard";
import CaseExplorer from "./features/case-explorer/CaseExplorer";
import CaseDetails from "./features/case-details/CaseDetails";

import "./App.css";

/** Отображает временную страницу нереализованного модуля. */
function ModulePlaceholder({ title }: { title: string }) {
  return (
    <section className="page-heading">
      <h1>{title}</h1>
      <p>Модуль ещё не реализован.</p>
    </section>
  );
}

/** Определяет маршруты приложения. */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />

          <Route path="cases" element={<CaseExplorer />} />

          <Route path="cases/:caseId" element={<CaseDetails />} />

          <Route
            path="analytics"
            element={<ModulePlaceholder title="Аналитика" />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
