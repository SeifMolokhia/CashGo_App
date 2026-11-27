import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { useCashGo } from '../context/CashGoContext';
import { ASSETS } from '../data/initialData';

export const TrackingScreen: React.FC = () => {
  const {
    activeReservation,
    pushStack,
    cancelActiveReservation,
    toggleArrivalStatus,
    showToast,
  } = useCashGo();

  const [trafficLayer, setTrafficLayer] = useState(false);
  const [recentered, setRecentered] = useState(true);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState<'call' | 'chat' | null>(null);
  const [confirmedPrice, setConfirmedPrice] = useState(false);
  const [chatMessage, setChatMessage] = useState('');

  if (!activeReservation) {
    return (
      <div className="w-full px-4 py-16 text-center space-y-4">
        <MaterialIcon name="local_shipping" className="text-[48px] text-secondary" />
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          No Active ATM Booking
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant">
          Book a personal stop or join a group stop in Cairo to track your mobile ATM vehicle.
        </p>
      </div>
    );
  }

  const isArrived = activeReservation.status === 'arrived';

  return (
    <div className="w-full px-4 pt-2 pb-28 flex flex-col gap-4">
      {/* Status Chip Bar */}
      <div className="flex items-center justify-between gap-2 py-1">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
          </span>
          <span className="font-label-caps text-label-caps uppercase tracking-wider text-primary">
            {isArrived ? 'VEHICLE ARRIVED' : 'BOOKING CONFIRMED'}
          </span>
        </div>
        <button
          type="button"
          onClick={toggleArrivalStatus}
          className="flex items-center gap-1 bg-surface-container hover:bg-surface-container-high px-2.5 py-1 rounded-full transition-colors"
        >
          <MaterialIcon name="sensors" className="text-[14px] text-primary" />
          <span className="font-label-numeric text-[11px] text-on-surface font-medium">
            {isArrived ? 'Status: Arrived' : 'Status: On the way'}
          </span>
        </button>
      </div>

      {/* Live Map Card */}
      <div className="relative w-full h-64 rounded-xl overflow-hidden bg-surface-container-high shadow-md">
        <ResilientImage
          src={ASSETS.trackingMap}
          alt="New Cairo route map"
          className={`w-full h-full object-cover transition-transform duration-500 ${
            recentered ? 'scale-100' : 'scale-105'
          } ${trafficLayer ? 'contrast-110 saturate-125' : ''}`}
          fallbackIcon="map"
          fallbackLabel={activeReservation.location}
        />

        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
          viewBox="0 0 360 288"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M42 245 C 90 220, 120 180, 160 160 C 200 140, 240 110, 310 65"
            opacity="0.28"
            stroke={trafficLayer ? '#ba5551' : '#006948'}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="6"
          />
          <path
            d="M42 245 C 90 220, 120 180, 160 160 C 200 140, 240 110, 310 65"
            stroke="#006948"
            strokeDasharray="6 4"
            strokeLinecap="round"
            strokeWidth="3"
          />
          <circle cx="42" cy="245" fill="#575e70" r="5" />
          <circle cx="42" cy="245" fill="#ffffff" r="2" />
        </svg>

        {/* Moving Mobile ATM Marker */}
        <div
          className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 transition-all duration-700 ${
            isArrived ? 'left-[82%] top-[24%]' : 'left-[46%] top-[51%]'
          }`}
        >
          <span className="absolute w-12 h-12 rounded-full bg-primary/20 animate-ping pointer-events-none" />
          <span className="absolute w-8 h-8 rounded-full bg-primary/30" />
          <div className="relative w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
            <MaterialIcon name="local_shipping" className="text-[19px]" />
          </div>
          <div className="mt-1 bg-on-background/90 text-surface backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm">
            <span className="font-label-numeric text-[10px] tracking-tight text-primary-fixed">
              {isArrived ? 'PARKED' : '48 KM/H'}
            </span>
          </div>
        </div>

        {/* Destination Marker */}
        <div className="absolute right-6 top-8 flex flex-col items-center z-10">
          <div className="flex items-center gap-1 bg-surface text-on-surface px-2 py-1 rounded shadow-md mb-1">
            <MaterialIcon name="flag" className="text-[14px] text-tertiary" />
            <span className="font-headline-sm text-body-sm font-semibold">
              {activeReservation.location}
            </span>
          </div>
          <div className="w-3 h-3 rounded-full bg-tertiary ring-4 ring-tertiary-fixed shadow-md" />
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-3 right-3 flex flex-col gap-1.5 z-20">
          <button
            type="button"
            aria-label="Recenter map"
            onClick={() => {
              setRecentered((v) => !v);
              showToast('Map centered on ATM vehicle', 'my_location');
            }}
            className="w-9 h-9 rounded-lg bg-surface text-on-surface shadow-md flex items-center justify-center active:scale-95 transition-transform"
          >
            <MaterialIcon name="my_location" className="text-[18px]" />
          </button>
          <button
            type="button"
            aria-label="Traffic Layer"
            onClick={() => {
              setTrafficLayer((v) => !v);
              showToast(
                !trafficLayer ? 'Cairo traffic overlay enabled' : 'Traffic overlay hidden',
                'traffic'
              );
            }}
            className={`w-9 h-9 rounded-lg shadow-md flex items-center justify-center active:scale-95 transition-all ${
              trafficLayer ? 'bg-primary text-on-primary' : 'bg-surface text-primary'
            }`}
          >
            <MaterialIcon name="traffic" className="text-[18px]" />
          </button>
        </div>

        {/* Route Origin/Stop Chip */}
        <div className="absolute top-3 left-3 bg-surface/95 backdrop-blur-md px-2.5 py-1.5 rounded-lg shadow-sm flex items-center gap-1.5 z-20">
          <span className="w-2 h-2 rounded-full bg-secondary" />
          <span className="font-label-numeric text-[11px] text-secondary">
            Maadi Hub
          </span>
          <MaterialIcon name="arrow_forward" className="text-[12px] text-outline" />
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="font-label-numeric text-[11px] font-semibold text-on-surface">
            {activeReservation.location}
          </span>
        </div>
      </div>

      {/* Vehicle Status Card */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-headline-sm text-headline-sm text-primary tracking-tight">
                {isArrived
                  ? 'Arrived at stop'
                  : `On the way • ${activeReservation.etaMins} mins`}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-secondary">
              Slot: <strong className="text-on-surface">{activeReservation.timeWindow}</strong> •{' '}
              {activeReservation.location}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="font-label-caps text-label-caps uppercase text-secondary">
              Arrival
            </span>
            <div className="font-display-currency-mobile text-display-currency-mobile font-bold text-on-background tracking-tighter">
              {isArrived ? 'NOW' : '14:18'}
            </div>
          </div>
        </div>

        <div className="w-full bg-surface-container rounded-full h-2 mb-4 overflow-hidden">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${activeReservation.progressPercent}%` }}
          />
        </div>

        <div className="bg-surface-container-low rounded-lg p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0">
              <MaterialIcon
                name="account_balance"
                className="text-[22px] text-primary"
              />
            </div>
            <div className="min-w-0">
              <div className="font-headline-sm text-body-md font-semibold text-on-surface truncate">
                {activeReservation.vanName}
              </div>
              <div className="font-label-numeric text-body-sm text-secondary truncate">
                {activeReservation.driverName} • {activeReservation.plateNumber}
              </div>
              <div className="font-body-sm text-[11px] text-secondary truncate">
                {activeReservation.vehicleModel}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Call Vehicle Operator"
              onClick={() => setContactOpen('call')}
              className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center hover:bg-surface-dim transition-colors"
            >
              <MaterialIcon name="call" className="text-[19px]" />
            </button>
            <button
              type="button"
              aria-label="Message Vehicle Operator"
              onClick={() => setContactOpen('chat')}
              className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center hover:bg-surface-dim transition-colors"
            >
              <MaterialIcon name="chat" className="text-[19px]" />
            </button>
          </div>
        </div>
      </div>

      {/* Group Stop Threshold Decision Card */}
      {activeReservation.isGroupStop && (
        <div className="bg-surface-container rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5">
              <MaterialIcon name="timer" className="text-[18px] text-tertiary" />
              <span className="font-headline-sm text-body-md font-bold text-on-surface">
                Booking closes in 2 hours
              </span>
            </div>
            <span className="bg-surface text-tertiary font-label-numeric text-body-sm px-2 py-0.5 rounded font-semibold whitespace-nowrap">
              01:58:30
            </span>
          </div>

          <p className="font-body-md text-body-md text-on-surface-variant mb-3">
            Confirm at{' '}
            <strong className="text-on-surface font-semibold">
              EGP {activeReservation.fee}
            </strong>{' '}
            or leave with a refund before booking closes.
          </p>

          <div className="bg-surface-container-lowest rounded-lg p-3 mb-3">
            <div className="flex items-center justify-between font-label-numeric text-body-sm mb-1.5">
              <span className="text-primary font-semibold flex items-center gap-1">
                <MaterialIcon name="groups" className="text-[16px]" />
                {activeReservation.groupJoinedCount} of {activeReservation.groupGoalCount}{' '}
                joined
              </span>
              <span className="text-secondary font-medium">
                Fee: EGP {activeReservation.fee}
              </span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden mb-1">
              <div
                className="bg-primary h-1.5 rounded-full"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      (activeReservation.groupJoinedCount /
                        activeReservation.groupGoalCount) *
                        100
                    )
                  )}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-body-sm text-secondary">
              <span>Current fee: EGP {activeReservation.fee} / person</span>
              <span className="text-primary font-medium">Drops to EGP 25 at 10</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setLeaveConfirmOpen(true)}
              className="h-11 px-3 rounded-lg bg-surface-container-highest text-tertiary font-headline-sm text-body-sm font-semibold hover:bg-surface-dim transition-colors flex items-center justify-center gap-1"
            >
              <MaterialIcon name="exit_to_app" className="text-[16px]" />
              <span>Leave with refund</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedPrice(true);
                showToast(`Confirmed slot at EGP ${activeReservation.fee}`, 'done_all');
              }}
              className={`h-11 px-3 rounded-lg text-on-primary font-headline-sm text-body-sm font-semibold transition-colors flex items-center justify-center gap-1 shadow-sm ${
                confirmedPrice ? 'bg-primary-container' : 'bg-primary'
              }`}
            >
              <MaterialIcon
                name={confirmedPrice ? 'done_all' : 'check_circle'}
                className="text-[16px]"
              />
              <span>
                {confirmedPrice
                  ? 'Confirmed'
                  : `Confirm at EGP ${activeReservation.fee}`}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ATM Machine Instructions */}
      <div className="bg-surface-container-low rounded-xl p-4 flex items-start gap-2.5">
        <MaterialIcon
          name="verified_user"
          className="text-[20px] text-primary shrink-0 mt-0.5"
        />
        <div>
          <h2 className="font-headline-sm text-body-md font-semibold text-on-surface mb-0.5">
            At the CashGo Machine
          </h2>
          <p className="font-body-sm text-body-sm text-secondary">
            When the mobile ATM vehicle parks at {activeReservation.location}, enter your one-time code at the machine to withdraw EGP{' '}
            {activeReservation.amount.toLocaleString('en-US')}.
          </p>
        </div>
      </div>

      {/* Persistent Bottom Primary CTA -> Goes straight to Withdraw (code) */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-surface/95 backdrop-blur-lg px-4 py-3 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          onClick={() => pushStack('withdraw-code')}
          className="w-full h-14 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-headline-sm text-headline-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.99] transition-all shadow-md"
        >
          <MaterialIcon name="pin" className="text-[22px]" />
          <span>Withdraw with code</span>
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
      </div>

      {/* Leave & Refund Confirmation Modal */}
      {leaveConfirmOpen && (
        <div
          className="fixed inset-0 z-[60] bg-on-background/50 backdrop-blur-sm flex items-end justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLeaveConfirmOpen(false);
          }}
        >
          <div className="bg-surface-container-lowest rounded-t-2xl p-6 w-full max-w-[430px] space-y-4 shadow-2xl">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Leave Group Stop &amp; Refund?
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Leaving before booking closes will cancel your slot at {activeReservation.location} and refund your EGP {activeReservation.fee} fee.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLeaveConfirmOpen(false)}
                className="h-12 rounded-xl bg-surface-container text-on-surface font-headline-sm text-body-md font-semibold"
              >
                Stay in Stop
              </button>
              <button
                type="button"
                onClick={() => {
                  setLeaveConfirmOpen(false);
                  cancelActiveReservation();
                }}
                className="h-12 rounded-xl bg-tertiary text-on-tertiary font-headline-sm text-body-md font-semibold"
              >
                Leave &amp; Refund
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Operator Contact Drawer */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-[60] bg-on-background/50 backdrop-blur-sm flex items-end justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setContactOpen(null);
          }}
        >
          <div className="bg-surface-container-lowest rounded-t-2xl p-6 w-full max-w-[430px] space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <MaterialIcon
                    name={contactOpen === 'call' ? 'call' : 'chat'}
                    className="text-[20px]"
                  />
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    {activeReservation.driverName}
                  </h3>
                  <p className="font-body-sm text-body-sm text-secondary">
                    {activeReservation.vanName}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close contact drawer"
                onClick={() => setContactOpen(null)}
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center"
              >
                <MaterialIcon name="close" className="text-[18px]" />
              </button>
            </div>

            {contactOpen === 'call' ? (
              <div className="bg-surface-container-low rounded-xl p-4 text-center space-y-2">
                <p className="font-label-caps text-label-caps uppercase text-primary">
                  Vehicle Operator Line
                </p>
                <p className="font-label-numeric text-headline-sm text-on-surface font-bold">
                  +20 2 2461 ••••
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactOpen(null);
                    showToast('Calling Mobile ATM Vehicle #04...', 'call');
                  }}
                  className="mt-2 w-full h-12 rounded-xl bg-primary text-on-primary font-headline-sm text-body-md font-semibold"
                >
                  Call Operator
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!chatMessage.trim()) return;
                  setChatMessage('');
                  setContactOpen(null);
                  showToast('Note sent to ATM Vehicle #04', 'send');
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="e.g. Parked near the main gate..."
                  className="w-full h-12 px-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-primary text-on-primary font-headline-sm text-body-md font-semibold"
                >
                  Send Note
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
