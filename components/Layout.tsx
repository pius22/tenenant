import React, { useState } from 'react';
import { useLocation, Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  CreditCard, 
  Settings, 
  Home,
  LogOut, 
  Menu,
  X,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  subItems?: { name: string; href: string }[];
}

export const Layout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(['Tenants', 'Landlords', 'Payments', 'Properties']);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigation: NavItem[] = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { 
      name: 'Tenants', 
      href: '/tenants', 
      icon: Users,
      subItems: [
        { name: 'View Tenants', href: '/tenants' },
        { name: 'Add Tenant', href: '/tenants?action=add' }
      ]
    },
    { 
      name: 'Landlords', 
      href: '/landlords', 
      icon: Building2,
      subItems: [
        { name: 'View Landlords', href: '/landlords' },
        { name: 'Add Landlord', href: '/landlords?action=add' }
      ]
    },
    { 
      name: 'Properties', 
      href: '/properties', 
      icon: Home,
      subItems: [
        { name: 'View Properties', href: '/properties' },
        { name: 'Add Property', href: '/properties?action=add' }
      ]
    },
    { 
      name: 'Payments', 
      href: '/payments', 
      icon: CreditCard,
      subItems: [
        { name: 'View Payments', href: '/payments' },
        { name: 'Add Payment', href: '/payments?action=add' }
      ]
    },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const toggleExpand = (name: string) => {
    setExpandedItems(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-md bg-white shadow-md text-slate-600"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            InsTenants
          </h1>
          <p className="text-xs text-slate-400 mt-1">System v2.0</p>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href && !item.subItems;
            const isExpanded = expandedItems.includes(item.name);
            const hasSubItems = !!item.subItems;

            return (
              <div key={item.name}>
                {hasSubItems ? (
                  <button
                    onClick={() => toggleExpand(item.name)}
                    className={`w-full flex items-center justify-between px-3 py-3 text-sm font-medium rounded-lg transition-colors
                      ${location.pathname.startsWith(item.href) ? 'text-white bg-slate-800' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
                    `}
                  >
                    <div className="flex items-center">
                      <item.icon className="mr-3 h-5 w-5" />
                      {item.name}
                    </div>
                    {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors
                      ${isActive 
                        ? 'bg-indigo-600 text-white' 
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
                    `}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </Link>
                )}

                {hasSubItems && isExpanded && (
                  <div className="ml-9 mt-1 space-y-1">
                    {item.subItems?.map(sub => (
                      <Link
                        key={sub.name}
                        to={sub.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block px-3 py-2 text-sm rounded-md transition-colors
                          ${(location.pathname === sub.href.split('?')[0] && location.search === (sub.href.split('?')[1] ? `?${sub.href.split('?')[1]}` : '')) 
                            ? 'text-white bg-indigo-600/50' 
                            : 'text-slate-400 hover:text-white hover:bg-slate-800'}
                        `}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-900">
             <Link to="/profile" className="flex items-center p-2 rounded-lg hover:bg-slate-800 transition-colors mb-2">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
                  {user?.name.charAt(0)}
                </div>
                <div className="ml-3 truncate">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-slate-400">View Profile</p>
                </div>
             </Link>
             <button 
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <LogOut className="mr-3 h-5 w-5" />
                Logout
              </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-0 overflow-auto h-screen bg-slate-50">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};
