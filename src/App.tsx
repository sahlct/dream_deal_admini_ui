import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/dashboard";

const Dummy = ({ title }: { title: string }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <h1 className="text-xl font-semibold">{title}</h1>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/menu-2" element={<Dummy title="Menu 2 Page" />} />
          <Route path="/menu-3" element={<Dummy title="Menu 3 Page" />} />
          <Route path="/menu-4" element={<Dummy title="Menu 4 Page" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
