import React from 'react';
import {
  LayoutDashboard,
  Search,
  BookmarkCheck,
  LayoutGrid,
  Brain,
  Settings,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface AppSidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  collapsed: boolean;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({
  currentPage,
  onPageChange,
  collapsed,
}) => {
  const { t } = useLanguage();

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { id: 'search', icon: Search, label: t('searchWord') },
    { id: 'saved', icon: BookmarkCheck, label: t('savedWords') },
    { id: 'board', icon: LayoutGrid, label: t('learningBoard') },
    { id: 'review', icon: Brain, label: t('reviewFlashcard') },
    { id: 'settings', icon: Settings, label: t('settings') },
  ];

  return (
    <aside
      className={`bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 flex flex-col ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white">改</span>
          </div>
          {!collapsed && (
            <span className="text-gray-900 dark:text-white">
              KaizenJapanese
            </span>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onPageChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
