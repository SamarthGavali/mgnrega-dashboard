const Header = () => {
  return (
    <header className="flex justify-between items-center bg-white shadow p-4">
      <h2 className="text-2xl font-semibold text-gray-700">MGNREGA Dashboard</h2>
      <div className="flex items-center gap-3">
        <span className="text-gray-600">Welcome, Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="avatar"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>
  );
};

export default Header;
