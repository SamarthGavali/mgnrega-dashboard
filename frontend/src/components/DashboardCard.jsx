const DashboardCard = ({ title, value, color }) => {
  const colorMap = {
    yellow: "bg-yellow-100",
    green: "bg-green-100",
    blue: "bg-blue-100",
    purple: "bg-purple-100",
  };

  return (
    <div className={`p-6 rounded-2xl shadow ${colorMap[color]}`}>
      <h3 className="text-gray-700 font-semibold">{title}</h3>
      <p className="text-3xl font-bold mt-2 text-gray-900">{value}</p>
    </div>
  );
};

export default DashboardCard;
