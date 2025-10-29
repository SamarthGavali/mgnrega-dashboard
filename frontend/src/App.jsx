import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardCard from "./components/DashboardCard";
import ChartSection from "./components/ChartSection";

function App() {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardCard title="Total Workers" value="1,24,560" color="yellow" />
            <DashboardCard title="Projects Active" value="312" color="green" />
            <DashboardCard title="Funds Utilized" value="₹45.3 Cr" color="blue" />
            <DashboardCard title="Avg. Work Days" value="54" color="purple" />
          </div>
          <ChartSection />
        </main>
      </div>
    </div>
  );
}

export default App;
