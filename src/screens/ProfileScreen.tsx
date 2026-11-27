import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { useCashGo } from '../context/CashGoContext';
import { ASSETS } from '../data/initialData';

export const ProfileScreen: React.FC = () => {
  const {
    paymentMethods,
    setDefaultPaymentMethod,
    startCorporateOrder,
    showToast,
    navigateTab,
  } = useCashGo();

  const [biometricLock, setBiometricLock] = useState(true);
  const [arrivalAlerts, setArrivalAlerts] = useState(true);

  return (
    <div className="w-full px-4 pt-3 pb-8 flex flex-col gap-4">
      {/* User Identity Card */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex items-center gap-3.5">
        <ResilientImage
          src={ASSETS.profileAvatar}
          alt="Profile Avatar"
          className="w-14 h-14 rounded-full object-cover shrink-0 bg-surface-container"
          fallbackIcon="person"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-headline-sm text-headline-sm text-on-surface">
              Seif Molokhia
            </h1>
            <span className="font-label-caps text-label-caps uppercase bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded-full">
              Verified
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 truncate">
            Cairo • New Cairo &amp; Maadi
          </p>
          <p className="font-label-numeric text-label-numeric text-secondary mt-0.5">
            ID: EG-CSH-48120
          </p>
        </div>
      </div>

      {/* Contract Stop (Fictional Organization) */}
      <div className="bg-surface-container-low rounded-xl p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-primary">
            <MaterialIcon name="apartment" className="text-[20px]" />
            <span className="font-label-caps text-label-caps uppercase font-bold">
              Contract Stop
            </span>
          </div>
          <span className="font-label-caps text-label-caps uppercase text-primary bg-primary/10 px-2 py-0.5 rounded">
            Free for Staff
          </span>
        </div>
        <div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            NileTech Towers, New Cairo
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Your organization is billed directly. Booked ATM time slots daily from 12:00 PM – 2:00 PM with EGP 0 employee fee.
          </p>
        </div>
        <button
          type="button"
          onClick={startCorporateOrder}
          className="w-full h-11 rounded-lg bg-primary text-on-primary font-body-sm font-semibold hover:bg-primary-container transition-colors"
        >
          Book NileTech Towers Slot (Free)
        </button>
      </div>

      {/* Linked Payment Sources */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Linked Payment Sources
          </h2>
          <span className="font-label-caps text-label-caps text-primary uppercase">
            Verified
          </span>
        </div>

        <div className="space-y-2">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-sm">
                  <MaterialIcon
                    name={
                      method.type === 'card'
                        ? 'credit_card'
                        : method.type === 'instapay'
                        ? 'account_balance'
                        : 'account_balance_wallet'
                    }
                    className="text-[20px]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-headline-sm text-body-md font-semibold text-on-surface truncate">
                    {method.title}
                  </p>
                  <p className="font-label-numeric text-label-numeric text-secondary truncate">
                    {method.subtitle}
                  </p>
                </div>
              </div>
              {method.isDefault ? (
                <span className="px-2 py-1 rounded bg-primary/10 text-primary font-label-caps text-label-caps uppercase font-bold shrink-0">
                  Default
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setDefaultPaymentMethod(method.id)}
                  className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-body-sm font-semibold shrink-0 transition-colors"
                >
                  Use Default
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Saved Cairo Stops */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Saved Cairo Stops
        </h2>

        <div className="space-y-2">
          {[
            {
              name: 'Home • Degla, Maadi',
              detail: 'Villa 14, Road 218, Degla, Maadi, Cairo',
              icon: 'home',
            },
            {
              name: 'Campus • AUC Gate 4',
              detail: 'Road 90 South, Fifth Settlement, New Cairo',
              icon: 'school',
            },
            {
              name: 'Work • NileTech Towers',
              detail: 'Fifth Settlement, New Cairo',
              icon: 'apartment',
            },
          ].map((hub) => (
            <div
              key={hub.name}
              className="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <MaterialIcon name={hub.icon} className="text-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-headline-sm text-body-md font-semibold text-on-surface truncate">
                    {hub.name}
                  </p>
                  <p className="font-body-sm text-body-sm text-secondary truncate">
                    {hub.detail}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigateTab('group-stops')}
                className="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-body-sm font-semibold shrink-0 hover:bg-surface-container-high transition-colors"
              >
                Stops
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Security & Alerts */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Preferences
        </h2>

        <div className="flex items-center justify-between py-1">
          <div>
            <p className="font-body-md font-semibold text-on-surface">
              Biometric Code Lock
            </p>
            <p className="font-body-sm text-body-sm text-secondary">
              Verify before showing one-time ATM code
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={biometricLock}
            onClick={() => {
              setBiometricLock((v) => !v);
              showToast(
                !biometricLock ? 'Biometric code lock enabled' : 'Biometric lock disabled',
                'verified_user'
              );
            }}
            className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
              biometricLock ? 'bg-primary' : 'bg-surface-container-highest'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                biometricLock ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="h-px bg-surface-container-high" />

        <div className="flex items-center justify-between py-1">
          <div>
            <p className="font-body-md font-semibold text-on-surface">
              Arrival Alerts
            </p>
            <p className="font-body-sm text-body-sm text-secondary">
              Notify 5 minutes before ATM vehicle arrives
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={arrivalAlerts}
            onClick={() => {
              setArrivalAlerts((v) => !v);
              showToast(
                !arrivalAlerts ? 'Arrival alerts enabled' : 'Arrival alerts muted',
                'notifications'
              );
            }}
            className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
              arrivalAlerts ? 'bg-primary' : 'bg-surface-container-highest'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                arrivalAlerts ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
