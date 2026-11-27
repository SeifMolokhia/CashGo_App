import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { useCashGo } from '../context/CashGoContext';

type FilterType = 'all' | 'walk' | 'today' | 'cheapest';

export const GroupStopsScreen: React.FC = () => {
  const {
    groupStops,
    toggleSaveStop,
    createGroupStop,
    openGroupStopDetails,
    startPersonalOrder,
  } = useCashGo();

  const [filter, setFilter] = useState<FilterType>('all');
  const [newStopModalOpen, setNewStopModalOpen] = useState(false);
  const [newStopLocation, setNewStopLocation] = useState('');
  const [newStopWindow, setNewStopWindow] = useState<'Next 1 hr' | 'Evening' | 'Tomorrow'>(
    'Next 1 hr'
  );

  const filteredStops = groupStops.filter((stop) => {
    if (filter === 'walk') return stop.isWalkable;
    if (filter === 'today') return stop.isToday;
    if (filter === 'cheapest') return stop.currentFee <= 32;
    return true;
  });

  const handleCreateStopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createGroupStop(newStopLocation, newStopWindow);
    setNewStopLocation('');
    setNewStopModalOpen(false);
  };

  return (
    <div className="w-full px-4 pt-3 pb-24 flex flex-col gap-4">
      {/* Header & Filter Chips */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
            Shared ATM Stops
          </span>
          <span className="inline-flex items-center gap-1.5 font-label-numeric text-label-numeric text-on-surface-variant bg-surface-container px-2.5 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Booked Slots
          </span>
        </div>

        <div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">
            Group stops near you
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            New Cairo &amp; Maadi • {groupStops.length} open stops · Target 10 people (EGP 25)
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
          {[
            { id: 'all' as FilterType, label: `All (${groupStops.length})`, icon: 'layers' },
            { id: 'walk' as FilterType, label: 'Walking (<500m)', icon: 'directions_walk' },
            { id: 'today' as FilterType, label: 'Today', icon: 'schedule' },
            { id: 'cheapest' as FilterType, label: 'Lowest Fee', icon: 'savings' },
          ].map((chip) => {
            const active = filter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilter(chip.id)}
                className={`shrink-0 h-10 px-4 rounded-full font-body-sm text-body-sm transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <MaterialIcon name={chip.icon} className="text-[16px]" />
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Group Stop Cards */}
      <div className="flex flex-col gap-4">
        {filteredStops.map((stop) => {
          const fillPct = Math.min(100, Math.round((stop.joinedCount / stop.maxCount) * 100));
          const badgeClass =
            stop.statusTone === 'primary'
              ? 'bg-primary-fixed text-on-primary-fixed'
              : stop.statusTone === 'secondary'
              ? 'bg-secondary-fixed text-on-secondary-fixed'
              : 'bg-surface-container-high text-on-surface-variant';

          return (
            <article
              key={stop.id}
              onClick={() => openGroupStopDetails(stop.id)}
              className="flex flex-col bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-caps text-label-caps ${badgeClass}`}
                    >
                      <MaterialIcon name={stop.statusIcon} className="text-[13px]" />
                      <span>{stop.hasJoined ? 'Joined' : stop.statusBadge}</span>
                    </span>
                    <span className="font-label-numeric text-label-numeric text-on-surface-variant">
                      {stop.distanceLabel}
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">
                    {stop.title}
                  </h2>
                  <div className="flex items-center gap-1 text-on-surface-variant mt-0.5">
                    <MaterialIcon name="schedule" className="text-[16px] text-primary" />
                    <span className="font-label-numeric text-label-numeric">
                      {stop.timeWindow}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Pin stop"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveStop(stop.id);
                  }}
                  className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors shrink-0"
                >
                  <MaterialIcon
                    name="bookmark"
                    filled={stop.saved}
                    className={`text-[20px] ${stop.saved ? 'text-primary' : ''}`}
                  />
                </button>
              </div>

              {/* Capacity Visual Progress */}
              <div className="mt-3 bg-surface-container-low rounded-lg p-3 flex flex-col gap-1.5">
                <div className="flex items-center justify-between font-label-numeric text-label-numeric">
                  <span className="text-on-surface font-semibold flex items-center gap-1">
                    <MaterialIcon name="group" className="text-[16px] text-primary" />
                    {stop.joinedCount} of {stop.maxCount} joined
                  </span>
                  <span className="text-primary font-bold">{fillPct}% filled</span>
                </div>
                <div className="w-full bg-surface-container h-2.5 rounded-full overflow-hidden flex">
                  <div
                    className="bg-primary h-full rounded-full transition-all duration-500"
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm pt-0.5 gap-2">
                  <span className="text-primary font-medium flex items-center gap-1 truncate">
                    <MaterialIcon name="trending_down" className="text-[14px] shrink-0" />
                    <span className="truncate">{stop.tierNote}</span>
                  </span>
                  <span className="font-label-caps text-label-caps text-on-surface-variant shrink-0">
                    {stop.rightFooterNote}
                  </span>
                </div>
              </div>

              {/* Pricing and Primary Interaction */}
              <div className="mt-3 pt-1 flex items-end justify-between gap-2">
                <div className="flex flex-col">
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                    Current fee
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight tabular-nums">
                      EGP {stop.currentFee}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      / person
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openGroupStopDetails(stop.id);
                  }}
                  className="h-12 px-5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-headline-sm text-body-md font-semibold flex items-center gap-1.5 active:scale-95 transition-all shadow-sm whitespace-nowrap"
                >
                  <span>{stop.hasJoined ? 'View Stop' : 'View & Join'}</span>
                  <MaterialIcon name="arrow_forward" className="text-[18px]" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Sticky Start a New Group Stop CTA */}
      <div className="sticky bottom-20 mt-2 w-full z-30">
        <div className="bg-surface/90 backdrop-blur-md p-1 rounded-full shadow-lg">
          <button
            type="button"
            onClick={() => setNewStopModalOpen(true)}
            className="w-full h-14 bg-primary text-on-primary rounded-full flex items-center justify-center gap-2 font-headline-sm text-headline-sm shadow-md active:scale-[0.99] transition-transform"
          >
            <MaterialIcon name="add" className="text-[24px]" />
            <span>Start a new group stop</span>
          </button>
        </div>
      </div>

      {/* Create New Group Stop Modal */}
      {newStopModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-on-background/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setNewStopModalOpen(false);
          }}
        >
          <form
            onSubmit={handleCreateStopSubmit}
            className="w-full max-w-[430px] bg-surface-container-lowest rounded-t-2xl p-6 flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Start a Group Stop
              </h3>
              <button
                type="button"
                aria-label="Close create stop modal"
                onClick={() => setNewStopModalOpen(false)}
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="new-stop-location"
                className="font-label-caps text-label-caps text-on-surface-variant uppercase"
              >
                Cairo Stop Location
              </label>
              <div className="h-12 bg-surface-container-low rounded-xl px-4 flex items-center gap-2">
                <MaterialIcon name="pin_drop" className="text-primary text-[20px]" />
                <input
                  id="new-stop-location"
                  type="text"
                  value={newStopLocation}
                  onChange={(e) => setNewStopLocation(e.target.value)}
                  placeholder="e.g. South 90th St, New Cairo"
                  className="bg-transparent w-full text-on-surface placeholder:text-on-surface-variant focus:outline-none font-body-md"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Target Time Slot
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['Next 1 hr', 'Evening', 'Tomorrow'] as const).map((win) => (
                  <button
                    key={win}
                    type="button"
                    onClick={() => setNewStopWindow(win)}
                    className={`py-2.5 px-3 rounded-xl font-label-numeric text-label-numeric text-center transition-colors ${
                      newStopWindow === win
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {win}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-3 text-body-sm text-on-surface-variant space-y-1">
              <p>
                <strong>Group pricing:</strong> EGP 250 split among members (EGP 25 each at 10+ people).
              </p>
              <p>
                Need cash right away with 3 or fewer people?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setNewStopModalOpen(false);
                    startPersonalOrder();
                  }}
                  className="text-primary font-semibold underline"
                >
                  Order personally (EGP 100)
                </button>
              </p>
            </div>

            <button
              type="submit"
              className="w-full h-14 bg-primary text-on-primary rounded-full font-headline-sm text-headline-sm flex items-center justify-center gap-2 mt-1"
            >
              <MaterialIcon name="groups" className="text-[20px]" />
              <span>Open Group Stop</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
