import React from 'react';
import { useCashGo } from '../context/CashGoContext';
import { ASSETS } from '../data/initialData';
import { StackScreenId, TabId } from '../types';
import { MaterialIcon } from './MaterialIcon';
import { ResilientImage } from './ResilientImage';

const TAB_TITLES: Record<TabId, string> = {
  home: 'Home',
  'group-stops': 'Group Stops',
  activity: 'Activity',
  profile: 'Profile',
};

const STACK_TITLES: Record<StackScreenId, string> = {
  'personal-order': 'Personal Order',
  'amount-payment': 'Amount & Payment',
  tracking: 'Booking & Tracking',
  'group-stop-details': 'Group Stop Details',
  'withdraw-code': 'Withdraw at Machine',
};

export const Header: React.FC = () => {
  const { activeTab, currentStackScreen, navigateTab, popStack, clearStack } = useCashGo();

  const isStack = currentStackScreen !== null;
  const subtitle = TAB_TITLES[activeTab];
  const stackTitle = currentStackScreen ? STACK_TITLES[currentStackScreen] : '';

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/90 backdrop-blur-xl pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 px-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {isStack && (
            <button
              type="button"
              aria-label="Go back"
              onClick={popStack}
              className="w-11 h-11 -ml-2 flex items-center justify-center text-on-surface rounded-full hover:bg-surface-container active:bg-surface-container-high transition-colors shrink-0"
            >
              <MaterialIcon name="arrow_back" className="text-[20px]" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              clearStack();
              navigateTab('home');
            }}
            className="flex items-center gap-2 min-w-0 text-left rounded-lg"
          >
            <ResilientImage
              src={ASSETS.logo}
              alt="CashGo Logo"
              className="h-8 w-8 rounded-lg object-contain shrink-0"
              fallbackIcon="account_balance"
            />
            {isStack ? (
              <h1 className="font-headline-sm text-headline-sm text-on-surface truncate">
                {stackTitle}
              </h1>
            ) : (
              <div className="flex flex-col min-w-0">
                <span className="font-headline-sm text-headline-sm text-primary tracking-tight leading-none truncate">
                  CashGo
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {subtitle}
                </span>
              </div>
            )}
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="h-9 px-2.5 bg-surface-container rounded-full flex items-center gap-1 text-on-surface-variant">
            <MaterialIcon name="location_on" className="text-[16px] text-primary" />
            <span className="font-label-caps text-label-caps font-semibold uppercase tracking-wider text-on-surface whitespace-nowrap">
              Cairo, EG
            </span>
          </div>
          <button
            type="button"
            aria-label="User Profile"
            onClick={() => navigateTab('profile')}
            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors"
          >
            <ResilientImage
              src={ASSETS.profileAvatar}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
              fallbackIcon="person"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
