import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { 
  Menu, 
  ChevronLeft, 
  Plus, 
  Zap, 
  BarChart2, 
  BarChart3, 
  X, 
  UserCheck, 
  FileText, 
  Users, 
  UserPlus, 
  ClipboardList, 
  Settings, 
  FileCheck, 
  User, 
  LayoutDashboard,
  Search,
  History,
  CreditCard,
  Package,     
  CheckSquare
} from 'lucide-react';
import './Sidebar.css';

// Role-based navigation configuration
const getNavigationByRole = (role) => {
  const roleMap = {
    'ROLE_ADMIN': [
      { id: 401, label: 'Admin Dashboard', to: '/admin/dashboard', icon: BarChart2 },
      { id: 402, label: 'Admin Analytics', to: '/admin/analytics', icon: BarChart3 },
      { id: 403, label: 'All Users', to: '/admin/users', icon: Users },
      { id: 404, label: 'Create Officer', to: '/admin/create-officer', icon: UserPlus },
      { id: 405, label: 'Citizen Management', to: '/admin/citizen-management', icon: UserCheck },
      { id: 406, label: 'Document Verification', to: '/admin/document-verification', icon: FileCheck },
      { id: 407, label: 'Audit Logs', to: '/admin/audit-logs', icon: ClipboardList },
      { id: 408, label: 'Settings', to: '/admin/settings', icon: Settings },
    ],
    'ROLE_PROGRAM_MANAGER': [
      { id: 301, label: 'Dashboard', to: '/program-manager/dashboard', icon: LayoutDashboard },
      { id: 302, label: 'Create Programs', to: '/create-programs', icon: Plus },
      { id: 303, label: 'Create Budget', to: '/create-budget', icon: Plus },
      { id: 304, label: 'Allocate Resources', to: '/allocate-resources', icon: Zap },
      { id: 305, label: 'View Summary', to: '/budget-summary', icon: BarChart2 },
    ],
    'ROLE_COMPLIANCE_OFFICER': [
      { id: 101, label: 'Compliance Dashboard', to: '/compliance', icon: BarChart2 },
      { id: 102, label: 'All Compliance', to: '/compliance/list', icon: ClipboardList },
      { id: 103, label: 'Create Compliance', to: '/compliance/create', icon: Plus },
    ],
    'ROLE_FINANCIAL_OFFICER': [
      { id: 501, label: 'Approve Applications', to: '/officer/applications', icon: FileCheck },
      { id: 502, label: 'View Applications', to: '/officer/all-applications', icon: ClipboardList },
      { id: 503, label: 'Citizen Search', to: '/officer/citizen-search', icon: Search },
      { id: 504, label: 'Verify Taxation', to: '/officer/verify-taxation', icon: Zap },
      { id: 505, label: 'Verify Disclosure', to: '/officer/verify-disclosure', icon: FileText },
    ],
    'ROLE_CITIZEN': [
      { id: 601, label: 'Citizen Registration', to: '/registration', icon: UserCheck },
      { id: 602, label: 'View Programs', to: '/citizen/programs', icon: Package },
      { id: 603, label: 'My Applications', to: '/citizen/my-applications', icon: CheckSquare },
      { id: 604, label: 'Upload Documents', to: '/documents', icon: FileText },
      { id: 605, label: 'Create Disclosure', to: '/citizen/create-disclosure', icon: FileText },
      { id: 606, label: 'Create Taxation', to: '/citizen/create-taxation', icon: Plus },
      { id: 607, label: 'My Taxation History', to: '/citizen/my-taxation-history', icon: History },
      { id: 608, label: 'Tax Payment', to: '/citizen/payment-screen', icon: CreditCard },
      { id: 609, label: 'My Disclosure History', to: '/citizen/my-disclosure-history', icon: History },
    ],
    'ROLE_GOVERNMENT_AUDITOR': [
      { id: 201, label: 'Audit Dashboard', to: '/audit', icon: BarChart2 },
      { id: 202, label: 'All Audits', to: '/audit/list', icon: Zap },
      { id: 203, label: 'Create Audit', to: '/audit/create', icon: Plus },
    ],
  };

  return roleMap[role] || [];
};

export const Sidebar = ({ onToggle, initialState = true }) => {
  const [isOpen, setIsOpen] = useState(initialState);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [navigationItems, setNavigationItems] = useState([]);
  const [role, setRole] = useState(null);
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    const storedName = localStorage.getItem('userName'); // Assuming you store name here
    
    setRole(storedRole);
    setUserName(storedName || 'User');
    setNavigationItems(getNavigationByRole(storedRole));

    const handleStorageChange = () => {
      const updatedRole = localStorage.getItem('role');
      const updatedName = localStorage.getItem('userName');
      setRole(updatedRole);
      setUserName(updatedName || 'User');
      setNavigationItems(getNavigationByRole(updatedRole));
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleSidebar = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    if (onToggle) {
      onToggle(newState);
    }
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  if (!role) {
    return null;
  }

  return (
    <>
      <motion.button
        className="sidebar-toggle-mobile"
        onClick={toggleMobileSidebar}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </motion.button>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="sidebar-overlay"
            onClick={toggleMobileSidebar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`sidebar ${isOpen ? 'expanded' : 'collapsed'} ${isMobileOpen ? 'mobile-open' : ''}`}
        initial={false}
        animate={{
          width: isOpen ? '280px' : '80px',
        }}
        transition={{ duration: 0.3 }}
      >
        <motion.button
          className="sidebar-toggle"
          onClick={toggleSidebar}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
        </motion.button>

        <nav className="sidebar-nav">
          {navigationItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <Icon size={20} />
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </NavLink>
              </motion.div>
            );
          })}
        </nav>

        {/* REPLACED SYSTEM VERSION WITH USER PROFILE SECTION */}
        <div className="sidebar-footer">
          <NavLink to="/profile" className="sidebar-profile-link">
            <div className="sidebar-user-info">
              <div className="user-avatar">
                <User size={24} />
              </div>
              <AnimatePresence mode="wait">
                {isOpen && (
                  <motion.div 
                    className="user-details"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                  >
                    <p className="user-name">{userName}</p>
                    <p className="user-role-label">
                      {role.replace('ROLE_', '').toLowerCase()}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </NavLink>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;