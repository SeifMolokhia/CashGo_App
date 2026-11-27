import React, { useEffect, useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { useCashGo } from '../context/CashGoContext';
import { ASSETS } from '../data/initialData';

const TOTAL_SECONDS = 300;

export const WithdrawCodeScreen: React.FC = () => {
  const {
    activeReservation,
    refreshOtpCode,
    completeWithdrawal,
    navigateTab,
  } = useCashGo();

  const [timeLeft, setTimeLeft] = useState(292); // 04:52
  const [refreshing, setRefreshing] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [cardFallbackOpen, setCardFallbackOpen] = useState(false);

  useEffect(() => {
    if (completed) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [completed]);

  if (!activeReservation) {
    return null;
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const dashOffset = 100 - (timeLeft / TOTAL_SECONDS) * 100;

  const handleRefreshCode = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      refreshOtpCode();
      setTimeLeft(TOTAL_SECONDS);
      setRefreshing(false);
    }, 550);
  };

  const handleConfirmReceived = () => {
    if (verifying || completed) return;
    setVerifying(true);
    window.setTimeout(() => {
      completeWithdrawal();
      setVerifying(false);
      setCompleted(true);
    }, 800);
  };

  const noteCount = Math.max(1, Math.round(activeReservation.amount / 200));

  return (
    <div className="w-full px-4 pt-3 pb-8 flex flex-col gap-4">
      {/* Status Badge & Arrival Context */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed shadow-sm">
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          <span className="font-label-caps text-label-caps uppercase tracking-wider">
            Vehicle at {activeReservation.location}
          </span>
        </div>
        <span className="font-label-numeric text-label-numeric text-secondary flex items-center gap-1">
          <MaterialIcon name="sensors" filled className="text-[16px] text-primary" />
          Live Synced
        </span>
      </div>

      {/* Instruction Banner */}
      <div className="bg-surface-container-low rounded-xl p-4 flex items-start gap-3 shadow-sm">
        <div className="w-9 h-9 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
          <MaterialIcon name="contactless" className="text-[22px]" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-headline-sm text-headline-sm text-on-surface">
            Enter this code at the CashGo machine
          </span>
          <p className="font-body-md text-body-md text-secondary mt-0.5">
            Step up to {activeReservation.vanName}, tap Cardless Withdrawal on the screen, and enter your 6-digit code.
          </p>
        </div>
      </div>

      {/* High-Security OTP Display Container */}
      <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm flex flex-col items-center">
        <div className="w-full flex items-center justify-between mb-3 gap-2">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">
            One-Time Code
          </span>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-numeric text-label-numeric">
            <MaterialIcon name="lock" className="text-[14px]" />
            <span>SINGLE USE</span>
          </div>
        </div>

        {/* Segmented OTP Display */}
        <div className="w-full py-4 px-2 bg-surface-container-low rounded-lg flex items-center justify-center gap-2">
          <div className="flex items-center gap-1.5">
            {activeReservation.otpDigits.slice(0, 3).map((d, i) => (
              <span
                key={i}
                className="w-10 h-14 flex items-center justify-center bg-surface-container-lowest rounded-lg font-code-otp-mobile text-code-otp-mobile text-on-surface shadow-sm"
              >
                {d}
              </span>
            ))}
          </div>
          <div className="w-2 h-1 bg-outline-variant rounded-full mx-0.5" />
          <div className="flex items-center gap-1.5">
            {activeReservation.otpDigits.slice(3, 6).map((d, i) => (
              <span
                key={i}
                className="w-10 h-14 flex items-center justify-center bg-surface-container-lowest rounded-lg font-code-otp-mobile text-code-otp-mobile text-on-surface shadow-sm"
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* Countdown Ring & Refresh */}
        <div className="w-full flex items-center justify-between mt-4 pt-3">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 flex items-center justify-center">
              <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-surface-container-high"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                />
                <path
                  className="text-primary transition-all duration-1000 ease-linear"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="100, 100"
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  strokeWidth="3.5"
                />
              </svg>
              <MaterialIcon name="timer" className="absolute text-[14px] text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-body-sm text-body-sm text-secondary">
                Code expires in
              </span>
              <span className="font-label-numeric text-label-numeric font-bold text-on-surface tabular-nums">
                {formattedTime}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRefreshCode}
            className="h-10 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high active:bg-surface-dim text-on-surface flex items-center gap-1.5 transition-colors"
          >
            <MaterialIcon
              name="refresh"
              className={`text-[18px] text-secondary ${
                refreshing ? 'animate-spin' : ''
              }`}
            />
            <span className="font-body-sm text-body-sm font-semibold">
              Refresh code
            </span>
          </button>
        </div>
      </div>

      {/* Withdrawal Details Card */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm">
        <div className="flex items-baseline justify-between mb-3">
          <span className="font-body-md text-body-md text-secondary">
            Amount to withdraw
          </span>
          <span className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tabular-nums">
            EGP {activeReservation.amount.toLocaleString('en-US')}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="p-3 rounded-lg bg-surface-container-low flex flex-col">
            <span className="font-label-caps text-label-caps text-secondary uppercase mb-1">
              Banknotes
            </span>
            <span className="font-label-numeric text-label-numeric text-on-surface font-semibold">
              {noteCount} × EGP 200 notes
            </span>
            <span className="font-body-sm text-body-sm text-secondary mt-0.5">
              Bank-stocked ATM
            </span>
          </div>
          <div className="p-3 rounded-lg bg-surface-container-low flex flex-col">
            <span className="font-label-caps text-label-caps text-secondary uppercase mb-1">
              ATM Window
            </span>
            <span className="font-label-numeric text-label-numeric text-primary font-semibold">
              Terminal Bay #1
            </span>
            <span className="font-body-sm text-body-sm text-secondary mt-0.5">
              Right side of vehicle
            </span>
          </div>
        </div>
      </div>

      {/* Visual ATM Slot Card */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex items-center gap-3.5">
        <ResilientImage
          src={ASSETS.atmShutter}
          alt="CashGo ATM machine cash slot"
          className="w-16 h-16 rounded-lg object-cover shrink-0"
          fallbackIcon="payments"
        />
        <div className="flex flex-col min-w-0">
          <span className="font-headline-sm text-headline-sm text-on-surface">
            ATM Machine Ready
          </span>
          <p className="font-body-sm text-body-sm text-secondary">
            The cash shutter lights up green when your notes dispense. Collect within 30 seconds.
          </p>
        </div>
      </div>

      {/* Small "Use my card instead" link */}
      <div className="w-full flex items-center justify-center py-1">
        <button
          type="button"
          onClick={() => setCardFallbackOpen(true)}
          className="group py-2 px-3 flex items-center gap-1.5 text-secondary hover:text-on-surface transition-colors min-h-[44px]"
        >
          <MaterialIcon name="credit_card" className="text-[16px]" />
          <span className="font-body-sm text-body-sm underline underline-offset-4 decoration-outline-variant group-hover:decoration-on-surface">
            Use my card instead
          </span>
        </button>
      </div>

      {/* Primary Action / Completed Banner */}
      {!completed ? (
        <button
          type="button"
          disabled={verifying}
          onClick={handleConfirmReceived}
          className="w-full h-14 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-headline-sm text-headline-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99] disabled:opacity-80"
        >
          <MaterialIcon
            name={verifying ? 'progress_activity' : 'check_circle'}
            className={`text-[22px] ${verifying ? 'animate-spin' : ''}`}
          />
          <span>
            {verifying ? 'Recording Receipt...' : 'I have received my cash'}
          </span>
        </button>
      ) : (
        <div className="bg-primary-fixed/40 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-on-primary-fixed">
            <MaterialIcon name="done_all" className="text-[22px] text-primary" />
            <span className="font-headline-sm text-headline-sm font-bold">
              Withdrawal Complete
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Your receipt is saved in Activity.
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigateTab('activity')}
              className="h-12 rounded-xl bg-primary text-on-primary font-body-sm font-semibold"
            >
              Open Activity
            </button>
            <button
              type="button"
              onClick={() => navigateTab('home')}
              className="h-12 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm font-semibold"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* Use Card Fallback Modal */}
      {cardFallbackOpen && (
        <div
          className="fixed inset-0 z-[60] bg-on-background/50 backdrop-blur-sm flex items-end justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCardFallbackOpen(false);
          }}
        >
          <div className="w-full max-w-[430px] bg-surface-container-lowest rounded-t-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <MaterialIcon name="credit_card" className="text-[20px]" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Use Your Own Bank Card
              </h3>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Insert your bank debit card into the ATM card reader on{' '}
              <strong>{activeReservation.vanName}</strong> and enter your regular bank PIN to withdraw your reserved EGP{' '}
              {activeReservation.amount.toLocaleString('en-US')}.
            </p>
            <button
              type="button"
              onClick={() => setCardFallbackOpen(false)}
              className="w-full h-12 rounded-xl bg-primary text-on-primary font-headline-sm text-body-md font-semibold"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
