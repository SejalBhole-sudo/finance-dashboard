import { NavLink } from 'react-router-dom'
import { useRole } from '../context/RoleContext'

function Sidebar() {
  const { role, setRole, darkMode, setDarkMode } = useRole()

  const links = [
    { to: "/", label: "Dashboard", icon: "📊" },
    { to: "/transactions", label: "Transactions", icon: "💳" },
    { to: "/insights", label: "Insights", icon: "💡" },
  ]

  return (
    <div className="w-72 h-full bg-gray-900 text-white flex flex-col p-6">
      <h1 className="text-2xl font-bold text-blue-400 mb-8">💰 FinanceApp</h1>

      <nav className="flex flex-col gap-2 flex-1">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-4 rounded-lg transition-all duration-200 
              ${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`
            }
          >
            <span className="text-xl">{link.icon}</span>
            <span className="font-medium text-lg">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-6 border-t border-gray-700 flex flex-col gap-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
        >
          <span className="text-gray-300 text-base">{darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}</span>
        </button>

        <div>
          <p className="text-base text-gray-500 mb-2 uppercase tracking-wider">Current Role</p>
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
          >
            <option value="viewer">👁 Viewer</option>
            <option value="admin">⚙️ Admin</option>
          </select>
          <p className="text-base text-gray-500 mt-2">
            {role === 'admin' ? 'Can add & edit transactions' : 'Read only access'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar