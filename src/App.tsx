import React from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { CashGoProvider, useCashGo } from './context/CashGoContext';
import { ActivityScreen } from './screens/ActivityScreen';
import { AmountPaymentScreen } from './screens/AmountPaymentScreen';
import { GroupStopDetailsScreen } from './screens/GroupStopDetailsScreen';
import { GroupStopsScreen } from './screens/GroupStopsScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PersonalOrderScreen } from './screens/PersonalOrderScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import { WithdrawCodeScreen } from './screens/WithdrawCodeScreen';

const CashGoShell: React.FC = () => {
  const { activeTab, currentStackScreen, toast } = useCashGo();

  const renderScreen = () => {
    if (currentStackScreen === 'personal-order') return <PersonalOrderScreen />;
    if (currentStackScreen === 'amount-payment') return <AmountPaymentScreen />;
    if (currentStackScreen === 'tracking') return <TrackingScreen />;
    if (currentStackScreen === 'group-stop-details') return <GroupStopDetailsScreen />;
    if (currentStackScreen === 'withdraw-code') return <WithdrawCodeScreen />;

    if (activeTab === 'home') return <HomeScreen />;
    if (activeTab === 'group-stops') return <GroupStopsScreen />;
    if (activeTab === 'activity') return <ActivityScreen />;
    return <ProfileScreen />;
  };

  return (
    <div className="min-h-dvh w-full bg-[#eef2f8] flex justify-center">
      <div className="w-full max-w-[430px] min-h-dvh bg-surface text-on-surface font-body-md flex flex-col relative shadow-[0_0_48px_rgba(21,28,39,0.08)]">
        <Header />
        <main className="flex-1 flex flex-col w-full">{renderScreen()}</main>
        <BottomNav />
        <Toast message={toast?.message || null} icon={toast?.icon} />
      </div>
    </div>
  );
};

export function App() {
  return (
    <CashGoProvider>
      <CashGoShell />
    </CashGoProvider>
  );
}

export default App;
