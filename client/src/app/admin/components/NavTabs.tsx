import {
    BarChart3,
    Users,
    Building2,
    MapPin,
    UtensilsCrossed,
    ShoppingCart,
    CreditCard,
  } from 'lucide-react';
  
  interface NavTabsProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
  }
  
  const NavTabs: React.FC<NavTabsProps> = ({ activeTab, setActiveTab }) => {
    const tabs = [
      { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
      { id: 'users', label: 'Users', icon: Users },
      { id: 'partners', label: 'Partners', icon: Building2 },
      { id: 'addresses', label: 'Addresses', icon: MapPin },
      { id: 'meals', label: 'Meals', icon: UtensilsCrossed },
      { id: 'orders', label: 'Orders', icon: ShoppingCart },
      { id: 'payments', label: 'Payments', icon: CreditCard },
    ];
  
    return (
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    );
  };
  
  export default NavTabs;