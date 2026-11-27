import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { useCashGo } from '../context/CashGoContext';
import { ASSETS } from '../data/initialData';

const CAIRO_PRESET_ADDRESSES = [
  'Villa 14, Road 218, Degla, Maadi, Cairo',
  'Building 9, District 5, Zamalek, Cairo',
  'AUC Gate 4, Road 90 South, New Cairo',
  'Street 9, Maadi, Cairo',
];

export const PersonalOrderScreen: React.FC = () => {
  const { orderDraft, updateOrderDraft, pushStack, showToast } = useCashGo();
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [draftAddressInput, setDraftAddressInput] = useState(orderDraft.address);

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftAddressInput.trim()) {
      updateOrderDraft({ address: draftAddressInput.trim() });
      setAddressModalOpen(false);
      showToast('Cairo stop address updated', 'location_on');
    }
  };

  return (
    <div className="w-full px-4 pt-3 pb-28 flex flex-col gap-4">
      {/* Map Preview */}
      <div className="relative w-full h-44 rounded-xl overflow-hidden bg-surface-container shadow-sm">
        <ResilientImage
          src={ASSETS.maadiMap}
          alt="Degla, Maadi, Cairo Map"
          className="w-full h-full object-cover"
          fallbackIcon="map"
          fallbackLabel="Maadi, Cairo"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-on-background/70 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-surface/95 backdrop-blur-md px-3 py-2 rounded-lg shadow-md">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
            </span>
            <div className="min-w-0">
              <p className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
                ATM Stop Pinpoint
              </p>
              <p className="font-headline-sm text-body-sm text-on-surface truncate">
                {orderDraft.address}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Edit stop location"
            onClick={() => {
              setDraftAddressInput(orderDraft.address);
              setAddressModalOpen(true);
            }}
            className="w-9 h-9 rounded-lg bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-primary shrink-0 transition-colors"
          >
            <MaterialIcon name="my_location" className="text-[20px]" />
          </button>
        </div>
      </div>

      {/* Section 1: Location & Parking Instructions */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <MaterialIcon name="location_on" className="text-primary mt-0.5 text-[20px]" />
            <div className="min-w-0">
              <span className="font-label-caps text-label-caps text-secondary uppercase">
                Your Cairo Location
              </span>
              <p className="font-headline-sm text-body-md text-on-surface font-semibold pt-0.5">
                {orderDraft.address}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setDraftAddressInput(orderDraft.address);
              setAddressModalOpen(true);
            }}
            className="h-9 px-3 bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold rounded-lg hover:bg-surface-container-high transition-colors shrink-0 flex items-center gap-1"
          >
            <MaterialIcon name="edit" className="text-[16px]" />
            <span>Change</span>
          </button>
        </div>

        <div className="pt-1">
          <label
            htmlFor="parking-note"
            className="block font-label-caps text-label-caps text-secondary uppercase mb-1"
          >
            Parking &amp; Gate Notes for ATM Vehicle
          </label>
          <div className="relative">
            <input
              id="parking-note"
              type="text"
              value={orderDraft.accessNote}
              onChange={(e) => updateOrderDraft({ accessNote: e.target.value })}
              className="w-full h-11 px-3 pr-9 bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-surface-container-lowest transition-colors"
              placeholder="Building entrance or gate instructions"
            />
            <MaterialIcon
              name="lock_clock"
              className="absolute right-2.5 top-2.5 text-secondary text-[20px] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Booked Time Slot Selection */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Choose Time Slot
          </h2>
          <span className="font-label-numeric text-label-numeric text-primary bg-primary-fixed/30 px-2 py-0.5 rounded font-semibold">
            No Queue
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => updateOrderDraft({ timingMode: 'asap' })}
            className={`w-full text-left p-3.5 rounded-xl transition-all ${
              orderDraft.timingMode === 'asap'
                ? 'bg-primary-container/10 ring-1 ring-primary/30'
                : 'bg-surface-container-low hover:bg-surface-container'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-on-primary">
                    <MaterialIcon name="bolt" className="text-[14px]" />
                  </span>
                  <span className="font-headline-sm text-body-md font-semibold text-on-surface">
                    As soon as possible
                  </span>
                </div>
                <p className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight font-bold pl-7">
                  18–25 mins
                </p>
                <p className="font-body-sm text-body-sm text-secondary pl-7">
                  Reserves next open slot (14:15 – 14:30) from Maadi hub
                </p>
              </div>
              <MaterialIcon
                name={
                  orderDraft.timingMode === 'asap'
                    ? 'check_circle'
                    : 'radio_button_unchecked'
                }
                filled={orderDraft.timingMode === 'asap'}
                className={`text-[24px] ${
                  orderDraft.timingMode === 'asap' ? 'text-primary' : 'text-outline'
                }`}
              />
            </div>
          </button>

          <div
            onClick={() => updateOrderDraft({ timingMode: 'later' })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                updateOrderDraft({ timingMode: 'later' });
              }
            }}
            className={`w-full text-left p-3.5 rounded-xl cursor-pointer transition-all ${
              orderDraft.timingMode === 'later'
                ? 'bg-primary-container/10 ring-1 ring-primary/30'
                : 'bg-surface-container-low hover:bg-surface-container'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container">
                    <MaterialIcon name="schedule" className="text-[14px]" />
                  </span>
                  <span className="font-headline-sm text-body-md font-semibold text-on-surface">
                    Schedule a later slot today
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-secondary pl-7">
                  Booked 30-min arrival window at your door
                </p>
              </div>
              <MaterialIcon
                name={
                  orderDraft.timingMode === 'later'
                    ? 'check_circle'
                    : 'radio_button_unchecked'
                }
                filled={orderDraft.timingMode === 'later'}
                className={`text-[24px] ${
                  orderDraft.timingMode === 'later' ? 'text-primary' : 'text-outline'
                }`}
              />
            </div>

            {orderDraft.timingMode === 'later' && (
              <div className="mt-3 pl-7 grid grid-cols-3 gap-2">
                {['16:00 - 16:30', '18:00 - 18:30', '20:00 - 20:30'].map((slot) => {
                  const active = orderDraft.timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateOrderDraft({ timeSlot: slot });
                      }}
                      className={`py-2 px-1 text-center font-label-numeric text-body-sm rounded-lg font-medium transition-colors min-h-[40px] ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      {slot.replace(' - ', '–')}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section 3: Pricing & Guarantee */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">
              Personal Order Fee
            </p>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              Flat Door-to-Door Fee
            </h3>
          </div>
          <div className="text-right">
            <span className="font-display-currency-mobile text-display-currency-mobile text-on-surface font-bold">
              100
            </span>
            <span className="font-label-numeric text-label-numeric text-secondary ml-1">
              EGP
            </span>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-lg p-3 space-y-2">
          <div className="flex items-center gap-2">
            <MaterialIcon name="verified_user" className="text-primary text-[18px] shrink-0" />
            <p className="font-body-sm text-body-sm text-on-surface">
              Bank-owned mobile ATM vehicle stops directly outside your location.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <MaterialIcon name="timer_off" className="text-primary text-[18px] shrink-0" />
            <p className="font-body-sm text-body-sm text-on-surface">
              No driving to an ATM, no parking hunt, and no queues.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <MaterialIcon name="pin" className="text-primary text-[18px] shrink-0" />
            <p className="font-body-sm text-body-sm text-secondary">
              Withdraw with a one-time app code or your own bank card.
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 px-4 py-3 pb-safe bg-surface/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          onClick={() => pushStack('amount-payment')}
          className="w-full h-14 bg-primary text-on-primary font-headline-sm text-headline-sm font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md hover:bg-primary-container active:scale-[0.99] transition-all"
        >
          <span>Continue to Amount</span>
          <span className="font-label-numeric text-label-numeric opacity-90 bg-on-primary/20 px-2 py-0.5 rounded-full">
            EGP 100
          </span>
          <MaterialIcon name="arrow_forward" className="text-[20px]" />
        </button>
      </div>

      {/* Address Editor Modal */}
      {addressModalOpen && (
        <div
          className="fixed inset-0 z-[60] bg-on-background/50 backdrop-blur-sm flex items-end justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddressModalOpen(false);
          }}
        >
          <form
            onSubmit={handleSaveAddress}
            className="w-full max-w-[430px] bg-surface-container-lowest rounded-t-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Edit Cairo Location
              </h3>
              <button
                type="button"
                aria-label="Close address editor"
                onClick={() => setAddressModalOpen(false)}
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
              >
                <MaterialIcon name="close" className="text-[18px]" />
              </button>
            </div>
            <div>
              <label
                htmlFor="cairo-address-input"
                className="block font-label-caps text-label-caps text-secondary uppercase mb-1.5"
              >
                Street Address in Cairo
              </label>
              <input
                id="cairo-address-input"
                type="text"
                value={draftAddressInput}
                onChange={(e) => setDraftAddressInput(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="Enter building, street, district in Cairo..."
              />
            </div>
            <div className="space-y-1.5">
              <span className="block font-label-caps text-label-caps text-secondary uppercase">
                Cairo Locations
              </span>
              <div className="grid grid-cols-1 gap-2">
                {CAIRO_PRESET_ADDRESSES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDraftAddressInput(preset)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-body-sm flex items-center gap-2 transition-colors ${
                      draftAddressInput === preset
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <MaterialIcon name="location_on" className="text-[16px] shrink-0" />
                    <span className="truncate">{preset}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => setAddressModalOpen(false)}
                className="flex-1 h-12 rounded-xl bg-surface-container text-on-surface font-headline-sm text-body-md font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 h-12 rounded-xl bg-primary text-on-primary font-headline-sm text-body-md font-semibold"
              >
                Save Location
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
