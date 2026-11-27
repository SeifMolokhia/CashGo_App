import React from 'react';
import { useCashGo } from '../context/CashGoContext';
import { TabId } from '../types';
import { MaterialIcon } from './MaterialIcon';

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: 'account_balance' },
  { id: 'group-stops', label: 'Group Stops', icon: 'near_me' },
  { id: 'activity', label: 'Activity', icon: 'receipt_long' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export const BottomNav: React.FC = () => {
  const { activeTab, currentStackScreen, navigateTab } = useCashGo();

  if (currentStackScreen !== null) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="sticky bottom-0 z-50 w-full pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-2px_12px_rgba(0,0,0,0.04)] border-t border-outline-variant/20 mt-auto"
    >
      <div className="flex justify-around items-center h-16 px-2">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => navigateTab(tab.id)}
              className={`flex flex-col items-center justify-center min-w-[60px] min-h-[48px] px-2 transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <MaterialIcon name={tab.icon} filled={isActive} className="text-[24px]" />
              <span className="font-body-sm text-body-sm mt-0.5">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
