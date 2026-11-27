import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { useCashGo } from '../context/CashGoContext';
import { PaymentChannelType } from '../types';

const PRESET_AMOUNTS = [500, 1000, 2000];

function getDenominationBreakdown(amount: number): string {
  if (amount > 0 && amount % 200 === 0) {
    return `${amount / 200} × EGP 200 banknotes`;
  }
  if (amount > 0 && amount % 100 === 0) {
    return `${amount / 100} × EGP 100 banknotes`;
  }
  return 'Mixed EGP 200 & EGP 100 banknotes';
}

function getPaymentIcon(type: PaymentChannelType): string {
  if (type === 'card') return 'credit_card';
  if (type === 'instapay') return 'account_balance';
  return 'account_balance_wallet';
}

export const AmountPaymentScreen: React.FC = () => {
  const {
    orderDraft,
    paymentMethods,
    updateOrderDraft,
    confirmBooking,
    addPaymentMethod,
  } = useCashGo();

  const [showCustomInput, setShowCustomInput] = useState(
    !PRESET_AMOUNTS.includes(orderDraft.amount)
  );
  const [customInputVal, setCustomInputVal] = useState(String(orderDraft.amount));
  const [isConfirming, setIsConfirming] = useState(false);
  const [addMethodOpen, setAddMethodOpen] = useState(false);

  const [newMethodType, setNewMethodType] = useState<PaymentChannelType>('card');
  const [newMethodTitle, setNewMethodTitle] = useState('');
  const [newMethodSubtitle, setNewMethodSubtitle] = useState('');

  const amount = orderDraft.amount;
  const fee = orderDraft.fee;
  const total = amount + fee;
  const formattedAmount = amount.toLocaleString('en-US');
  const formattedTotal = total.toLocaleString('en-US');

  const handleSelectPreset = (val: number) => {
    setShowCustomInput(false);
    updateOrderDraft({ amount: val });
  };

  const handleCustomChange = (raw: string) => {
    setCustomInputVal(raw);
    const parsed = parseInt(raw, 10);
    if (!isNaN(parsed) && parsed >= 100) {
      updateOrderDraft({ amount: Math.min(10000, parsed) });
    }
  };

  const handleConfirm = () => {
    if (isConfirming) return;
    setIsConfirming(true);
    window.setTimeout(() => {
      confirmBooking();
      setIsConfirming(false);
    }, 650);
  };

  const handleAddMethodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMethodTitle.trim()) return;
    addPaymentMethod(
      newMethodType,
      newMethodTitle,
      newMethodSubtitle || 'Verified IPN Channel'
    );
    setNewMethodTitle('');
    setNewMethodSubtitle('');
    setAddMethodOpen(false);
  };

  return (
    <div className="w-full px-4 pt-3 pb-28 flex flex-col gap-4">
      {/* Progress Stepper */}
      <div className="flex items-center justify-between px-1 py-1">
        <div className="flex items-center gap-1.5">
          <span className="w-6 h-1.5 rounded-full bg-primary" />
          <span className="w-6 h-1.5 rounded-full bg-primary" />
          <span className="w-6 h-1.5 rounded-full bg-primary" />
          <span className="w-2 h-1.5 rounded-full bg-surface-container-highest" />
        </div>
        <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
          Step 3 of 4 • Amount &amp; Payment
        </span>
      </div>

      {/* Hero Amount Display Card */}
      <section className="bg-surface-container-lowest rounded-xl p-4 shadow-sm relative overflow-hidden">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-label-caps text-label-caps uppercase text-secondary">
            Withdrawal Amount
          </span>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps">
            <MaterialIcon name="lock" className="text-[14px]" />
            <span>ATM Cash Hold</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2 my-2">
          <span className="font-headline-sm text-headline-sm text-secondary font-medium">
            EGP
          </span>
          <span className="font-display-currency-mobile text-display-currency-mobile text-on-surface tracking-tight">
            {formattedAmount}
          </span>
        </div>

        <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container-low text-on-surface-variant">
          <MaterialIcon name="payments" className="text-primary text-[18px] shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
              At the machine:{' '}
              <strong className="text-on-surface font-semibold">
                {getDenominationBreakdown(amount)}
              </strong>
            </p>
          </div>
          <MaterialIcon name="verified" className="text-secondary text-[16px] shrink-0" />
        </div>
      </section>

      {/* Quick Pick Banknote Bundles */}
      <section className="space-y-2">
        <label className="block font-label-caps text-label-caps uppercase text-secondary px-1">
          Quick Pick Amounts
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          {PRESET_AMOUNTS.map((preset) => {
            const isActive = !showCustomInput && amount === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`h-12 px-3 rounded-lg flex items-center justify-between active:scale-[0.98] transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                }`}
              >
                <span
                  className={`font-headline-sm text-headline-sm tabular-nums ${
                    isActive ? 'font-semibold' : ''
                  }`}
                >
                  {preset.toLocaleString('en-US')}
                </span>
                <span
                  className={`font-label-caps text-label-caps ${
                    isActive ? 'text-on-primary-container' : 'text-secondary'
                  }`}
                >
                  EGP
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowCustomInput((v) => !v)}
            className={`h-12 px-3 rounded-lg flex items-center justify-between active:scale-[0.98] transition-all ${
              showCustomInput
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
            }`}
          >
            <span
              className={`font-body-md text-body-md font-medium truncate ${
                showCustomInput ? 'text-on-primary' : 'text-secondary'
              }`}
            >
              Custom...
            </span>
            <MaterialIcon
              name="edit"
              className={`text-[18px] ${
                showCustomInput ? 'text-on-primary' : 'text-secondary'
              }`}
            />
          </button>
        </div>

        {showCustomInput && (
          <div className="mt-2 p-2.5 rounded-lg bg-surface-container-lowest shadow-sm flex items-center gap-2">
            <span className="font-headline-sm text-headline-sm text-secondary pl-1">
              EGP
            </span>
            <input
              type="number"
              min={100}
              max={10000}
              step={100}
              value={customInputVal}
              onChange={(e) => handleCustomChange(e.target.value)}
              placeholder="Enter multiple of 100"
              className="flex-1 h-10 px-2 font-headline-sm text-headline-sm text-on-surface bg-transparent focus:outline-none placeholder:text-secondary/50 tabular-nums"
            />
            <button
              type="button"
              onClick={() => {
                const num = parseInt(customInputVal, 10);
                if (!isNaN(num) && num >= 100) {
                  updateOrderDraft({ amount: Math.min(10000, num) });
                }
              }}
              className="px-4 h-9 rounded-lg bg-primary text-on-primary font-body-sm text-body-sm font-semibold"
            >
              Set
            </button>
          </div>
        )}
      </section>

      {/* Payment Source Selection */}
      <section className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <label className="font-label-caps text-label-caps uppercase text-secondary">
            Pay From
          </label>
          <span className="font-label-caps text-label-caps text-primary flex items-center gap-1">
            <MaterialIcon name="encrypted" className="text-[14px]" />
            Bank &amp; Wallet
          </span>
        </div>

        <div className="space-y-2">
          {paymentMethods.map((method) => {
            const selected = orderDraft.selectedPaymentId === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => updateOrderDraft({ selectedPaymentId: method.id })}
                className={`w-full text-left rounded-xl p-4 flex items-center justify-between transition-all ${
                  selected
                    ? 'bg-surface-container-lowest shadow-sm ring-1 ring-primary/25'
                    : 'bg-surface-container-low hover:bg-surface-container'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-primary-fixed text-on-primary-fixed'
                        : 'bg-surface-container-high text-on-surface'
                    }`}
                  >
                    <MaterialIcon
                      name={getPaymentIcon(method.type)}
                      className="text-[20px]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-headline-sm text-headline-sm text-on-surface truncate">
                        {method.title}
                      </span>
                      {method.isDefault && (
                        <span className="px-1.5 py-0.5 rounded bg-surface-container-high font-label-caps text-label-caps text-secondary shrink-0">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="font-label-numeric text-label-numeric text-secondary mt-0.5 truncate">
                      {method.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-transparent'
                  }`}
                >
                  <MaterialIcon name="check" className="text-[14px]" />
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-0.5 px-1">
          <button
            type="button"
            onClick={() => setAddMethodOpen(true)}
            className="flex items-center gap-1.5 text-primary hover:text-primary-container transition-colors py-1 min-h-[40px]"
          >
            <MaterialIcon name="add_circle" className="text-[18px]" />
            <span className="font-body-md text-body-md font-semibold">
              Add payment method
            </span>
          </button>
        </div>
      </section>

      {/* Fee Summary Breakdown Card */}
      <section className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps uppercase text-secondary">
            Summary
          </span>
          <span className="font-label-caps text-label-caps text-primary">
            Clear Fee
          </span>
        </div>

        <div className="space-y-2 text-on-surface">
          <div className="flex items-center justify-between font-body-md text-body-md">
            <span className="text-secondary">Withdrawal amount</span>
            <span className="font-label-numeric text-label-numeric text-on-surface">
              EGP {formattedAmount}.00
            </span>
          </div>
          <div className="flex items-center justify-between font-body-md text-body-md">
            <div className="flex items-center gap-1">
              <span className="text-secondary">Stop fee</span>
              <MaterialIcon name="info" className="text-[14px] text-secondary" />
            </div>
            <span className="font-label-numeric text-label-numeric text-on-surface">
              {fee === 0 ? 'EGP 0.00 (Org Billed)' : `EGP ${fee.toFixed(2)}`}
            </span>
          </div>
          <div className="text-[11px] text-secondary pl-0.5">{orderDraft.stopName}</div>
        </div>

        <div className="h-px w-full bg-surface-container-high my-1" />

        <div className="flex items-baseline justify-between pt-1">
          <div>
            <p className="font-body-sm text-body-sm text-secondary font-medium">
              Total
            </p>
            <p className="text-[11px] text-secondary">Pre-authorized for slot</p>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-headline-sm text-headline-sm text-secondary font-medium">
              EGP
            </span>
            <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold tracking-tight tabular-nums">
              {formattedTotal}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-surface-container-low flex items-start gap-2">
          <MaterialIcon
            name="pin"
            className="text-primary text-[18px] mt-0.5 shrink-0"
          />
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            Your one-time code unlocks as soon as the booking is confirmed. Withdraw at the machine during your booked slot.
          </p>
        </div>
      </section>

      {/* Sticky Confirm Booking CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 px-4 py-3 pb-safe bg-surface/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          disabled={isConfirming}
          onClick={handleConfirm}
          className="w-full h-14 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-headline-sm text-headline-sm flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-all disabled:opacity-80"
        >
          <MaterialIcon
            name={isConfirming ? 'progress_activity' : 'lock'}
            className={`text-[20px] ${isConfirming ? 'animate-spin' : ''}`}
          />
          <span>
            {isConfirming
              ? 'Confirming Slot...'
              : `Confirm booking (EGP ${formattedTotal})`}
          </span>
        </button>
      </div>

      {/* Add Payment Method Modal */}
      {addMethodOpen && (
        <div
          className="fixed inset-0 z-[60] bg-on-background/50 backdrop-blur-sm flex items-end justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddMethodOpen(false);
          }}
        >
          <form
            onSubmit={handleAddMethodSubmit}
            className="w-full max-w-[430px] bg-surface-container-lowest rounded-t-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Link Payment Source
              </h3>
              <button
                type="button"
                aria-label="Close payment modal"
                onClick={() => setAddMethodOpen(false)}
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
              >
                <MaterialIcon name="close" className="text-[18px]" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'card', label: 'Bank Card' },
                  { id: 'instapay', label: 'Bank Account' },
                  { id: 'wallet', label: 'Wallet' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setNewMethodType(opt.id)}
                  className={`py-2.5 rounded-xl font-body-sm font-semibold transition-colors ${
                    newMethodType === opt.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div>
              <label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">
                Bank or Wallet Name
              </label>
              <input
                type="text"
                required
                value={newMethodTitle}
                onChange={(e) => setNewMethodTitle(e.target.value)}
                placeholder="e.g. QNB Debit Card"
                className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label className="block font-label-caps text-label-caps text-secondary uppercase mb-1">
                Last 4 Digits or Number
              </label>
              <input
                type="text"
                value={newMethodSubtitle}
                onChange={(e) => setNewMethodSubtitle(e.target.value)}
                placeholder="e.g. •••• 7731 • Exp 11/29"
                className="w-full h-11 px-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-primary text-on-primary font-headline-sm text-body-md font-semibold"
            >
              Add Source
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
