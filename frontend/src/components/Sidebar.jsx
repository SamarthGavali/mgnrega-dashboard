import { Home, BarChart2, Users, FileText } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-5 flex flex-col">
      <h1 className="text-2xl font-bold mb-8 text-center">MGNREGA</h1>
      <nav className="space-y-4">
        <a href="#" className="flex items-center gap-3 hover:text-yellow-400">
          <Home size={18} /> Dashboard
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-yellow-400">
          <BarChart2 size={18} /> Reports
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-yellow-400">
          <Users size={18} /> Workers
        </a>
        <a href="#" className="flex items-center gap-3 hover:text-yellow-400">
          <FileText size={18} /> Schemes
        </a>
      </nav>
    </div>
  );
};

export default Sidebar;
