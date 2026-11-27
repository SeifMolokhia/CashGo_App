import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { useCashGo } from '../context/CashGoContext';
import { computeGroupFee } from '../data/initialData';

export const GroupStopDetailsScreen: React.FC = () => {
  const {
    groupStops,
    selectedGroupStopId,
    startGroupOrderFromStop,
    cancelActiveReservation,
    pushStack,
    showToast,
  } = useCashGo();

  const stop =
    groupStops.find((s) => s.id === selectedGroupStopId) || groupStops[0];
  const [copied, setCopied] = useState(false);

  const remainingToTen = Math.max(0, 10 - stop.joinedCount);
  const currentFee = computeGroupFee(stop.joinedCount);
  const fillPct = Math.min(100, Math.round((stop.joinedCount / stop.maxCount) * 100));
  const perUserExact = (250 / stop.joinedCount).toFixed(2);

  const groupStatusSentence =
    remainingToTen > 0
      ? `${stop.joinedCount} of ${stop.maxCount} joined. Your fee now: EGP ${currentFee}. Invite ${remainingToTen} more to drop it to EGP 25`
      : `${stop.joinedCount} of ${stop.maxCount} joined. Your fee now: EGP 25 (lowest rate unlocked).`;

  const handleCopyInvite = () => {
    const url = `https://cashgo.eg/stops/${stop.id}?ref=group`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    showToast('Invite link copied to clipboard', 'content_copy');
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleShareInvite = () => {
    navigator.clipboard
      ?.writeText(
        `Join my CashGo mobile ATM stop at ${stop.shortTitle} (${stop.timeWindow}) so we drop the fee to EGP 25: https://cashgo.eg/stops/${stop.id}`
      )
      .catch(() => {});
    showToast(`Invite message ready for ${stop.shortTitle}`, 'share');
  };

  return (
    <div className="w-full px-4 pt-3 pb-32 flex flex-col gap-4">
      {/* Map Pin Preview Section */}
      <div className="relative w-full h-52 rounded-xl overflow-hidden bg-surface-container-high shadow-sm">
        <ResilientImage
          src={stop.mapImage}
          alt={`${stop.title} map preview`}
          className="w-full h-full object-cover"
          fallbackIcon="map"
          fallbackLabel={stop.shortTitle}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-background/70 via-transparent to-on-background/20 pointer-events-none flex flex-col justify-between p-4">
          <div className="flex items-center justify-between w-full">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface/95 text-on-surface shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-label-caps text-label-caps text-primary tracking-wider uppercase">
                Booked Slot
              </span>
            </div>
            <div className="px-2.5 py-1 rounded-full bg-surface-container-lowest/90 text-on-surface text-body-sm font-label-numeric shadow-sm">
              ETA: {stop.etaMins} mins
            </div>
          </div>

          <div className="flex items-end justify-between gap-2">
            <div className="flex items-center gap-2.5 bg-surface/95 backdrop-blur-md px-3.5 py-2 rounded-lg shadow-md max-w-[85%]">
              <MaterialIcon
                name="local_shipping"
                filled
                className="text-primary text-[22px] shrink-0"
              />
              <div className="min-w-0">
                <p className="font-headline-sm text-headline-sm text-on-surface leading-tight truncate">
                  {stop.shortTitle}
                </p>
                <p className="font-label-caps text-label-caps text-secondary truncate">
                  {stop.vanName}
                </p>
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md shrink-0">
              <MaterialIcon name="near_me" className="text-[18px]" />
            </div>
          </div>
        </div>
      </div>

      {/* Key Information Card */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
              Booked Time Slot (No Queue)
            </span>
            <span className="font-label-numeric text-body-sm text-primary font-bold bg-primary-fixed/30 px-2 py-0.5 rounded whitespace-nowrap">
              {stop.startsInLabel}
            </span>
          </div>
          <p className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">
            {stop.timeWindow.replace(' today', '')}{' '}
            <span className="text-body-lg text-secondary font-normal">today</span>
          </p>
        </div>

        <div className="flex items-start gap-2.5 bg-surface-container-low p-3 rounded-lg">
          <MaterialIcon
            name="location_on"
            filled
            className="text-primary text-[20px] mt-0.5 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="font-body-md text-body-md font-semibold text-on-surface leading-snug">
              {stop.title}
            </p>
            <p className="font-body-sm text-body-sm text-secondary truncate">
              {stop.address}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 pt-0.5">
          <MaterialIcon
            name="account_balance"
            className="text-secondary text-[20px] mt-0.5 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="font-body-sm text-body-sm font-semibold text-on-surface">
              Bank-Owned Mobile ATM Machine
            </p>
            <p className="font-label-caps text-label-caps text-secondary mt-0.5">
              Withdraw with one-time app code or your own bank card
            </p>
          </div>
        </div>
      </div>

      {/* Live Dynamic Pricing Breakdown Card */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-3 relative overflow-hidden">
        <div className="flex items-baseline justify-between">
          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
              Your Fee Now
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-headline-sm text-headline-sm text-secondary">
                EGP
              </span>
              <span className="font-display-currency-mobile text-display-currency-mobile text-primary tracking-tight tabular-nums">
                {currentFee}
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center gap-1 font-label-numeric text-label-numeric bg-surface-container px-2.5 py-1 rounded text-on-secondary-container">
              <MaterialIcon name="groups" className="text-[14px]" />
              <span>
                {stop.joinedCount} of {stop.maxCount} joined
              </span>
            </span>
          </div>
        </div>

        {/* Exact PRD Status Message */}
        <div className="bg-primary/10 rounded-lg p-3 flex items-start gap-2">
          <MaterialIcon name="trending_down" className="text-primary text-[20px] shrink-0 mt-0.5" />
          <p className="font-body-sm text-body-sm text-primary font-medium leading-snug">
            {groupStatusSentence}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden flex">
            <div
              className="bg-primary h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${fillPct}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-secondary">
            <span className="font-label-caps text-label-caps">
              Stop Total: EGP 250
            </span>
            <span className="font-label-caps text-label-caps">
              10+ People: EGP 25
            </span>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-lg p-3 flex flex-col gap-1.5 font-label-numeric text-label-numeric text-on-surface-variant">
          <div className="flex justify-between items-center">
            <span>Shared Stop Base</span>
            <span>EGP 250.00</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Joined Members</span>
            <span>÷ {stop.joinedCount} people</span>
          </div>
          <div className="h-[1px] bg-outline-variant/30 my-0.5" />
          <div className="flex justify-between items-center text-on-surface font-bold">
            <span>Current Per-Person Fee</span>
            <span className="text-primary font-headline-sm text-[16px]">
              EGP {perUserExact} → EGP {currentFee}
            </span>
          </div>
        </div>
      </div>

      {/* Invite Button & Social Pooling Module */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <p className="font-body-md text-body-md font-semibold text-on-surface">
              Invite people nearby
            </p>
            <p className="font-body-sm text-body-sm text-secondary">
              Before booking closes, confirm at EGP {currentFee} or leave with a refund.
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-secondary shrink-0">
            <MaterialIcon name="share" className="text-[18px]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleShareInvite}
            className="h-12 bg-surface-container-low hover:bg-surface-container active:bg-surface-container-high text-on-surface rounded-lg flex items-center justify-center gap-1.5 font-body-sm transition-colors"
          >
            <MaterialIcon name="share" className="text-[18px] text-primary" />
            <span className="font-medium">Invite Friends</span>
          </button>
          <button
            type="button"
            onClick={handleCopyInvite}
            className="h-12 bg-surface-container-low hover:bg-surface-container active:bg-surface-container-high text-on-surface rounded-lg flex items-center justify-center gap-1.5 font-body-sm transition-colors"
          >
            <MaterialIcon name="content_copy" className="text-[18px] text-secondary" />
            <span className="font-medium">{copied ? 'Copied!' : 'Copy Invite Link'}</span>
          </button>
        </div>

        {stop.hasJoined && (
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={cancelActiveReservation}
              className="h-11 rounded-lg bg-surface-container-highest text-tertiary font-body-sm font-semibold"
            >
              Leave with refund
            </button>
            <button
              type="button"
              onClick={() => pushStack('tracking')}
              className="h-11 rounded-lg bg-primary/10 text-primary font-body-sm font-semibold"
            >
              View Tracking
            </button>
          </div>
        )}
      </div>

      {/* Fixed Bottom Sticky Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-surface/95 backdrop-blur-xl px-4 py-3 pb-safe shadow-[0_-4px_16px_rgba(0,0,0,0.06)] flex flex-col gap-1">
        <button
          type="button"
          onClick={() => startGroupOrderFromStop(stop.id)}
          className="w-full h-14 bg-primary active:bg-primary-container text-on-primary rounded-xl font-headline-sm text-headline-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99]"
        >
          <MaterialIcon name="check_circle" className="text-[22px]" />
          <span>Join (EGP {currentFee})</span>
        </button>
        <p className="text-center font-label-caps text-label-caps text-secondary">
          Never more than EGP 100 • Drops to EGP 25 at 10 people
        </p>
      </div>
    </div>
  );
};
