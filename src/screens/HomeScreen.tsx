import React, { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { ResilientImage } from '../components/ResilientImage';
import { useCashGo } from '../context/CashGoContext';
import { ASSETS } from '../data/initialData';

export const HomeScreen: React.FC = () => {
  const {
    activeReservation,
    paymentMethods,
    navigateTab,
    pushStack,
    startPersonalOrder,
    startCorporateOrder,
  } = useCashGo();

  const [codeModalOpen, setCodeModalOpen] = useState(false);

  const defaultPayment =
    paymentMethods.find((m) => m.isDefault) || paymentMethods[0];

  return (
    <div className="w-full px-4 pt-4 pb-6 flex flex-col gap-5">
      {/* Upcoming Booking Banner (shown when there is an active reservation) */}
      {activeReservation && activeReservation.status !== 'completed' && (
        <section aria-label="Upcoming Booking" className="w-full">
          <div className="bg-surface-container-low rounded-xl p-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary">
                  <MaterialIcon name="local_shipping" className="text-[18px]" />
                </span>
                <span className="font-label-caps text-label-caps uppercase text-primary font-bold tracking-wider">
                  Upcoming Booking
                </span>
              </div>
              <span className="font-label-numeric text-label-numeric font-semibold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">
                {activeReservation.timeWindow}
              </span>
            </div>

            <div className="flex flex-col mb-3">
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
                {activeReservation.vanName}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                {activeReservation.status === 'arrived' ? (
                  <>
                    Arrived at{' '}
                    <span className="font-semibold text-on-surface">
                      {activeReservation.location}
                    </span>
                  </>
                ) : (
                  <>
                    Arriving at{' '}
                    <span className="font-semibold text-on-surface">
                      {activeReservation.location}
                    </span>{' '}
                    in{' '}
                    <span className="font-label-numeric font-bold text-primary">
                      {activeReservation.etaMins} mins
                    </span>
                  </>
                )}
              </p>
            </div>

            <div className="w-full bg-surface-container rounded-full h-1.5 mb-3 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${activeReservation.progressPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <MaterialIcon name="pin" className="text-[16px] text-primary" />
                <span className="font-label-caps text-label-caps font-semibold">
                  CODE READY
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => pushStack('tracking')}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-surface-container text-on-surface rounded-lg text-body-sm font-semibold hover:bg-surface-container-high transition-colors min-h-[40px] whitespace-nowrap"
                >
                  <MaterialIcon name="map" className="text-[16px] text-primary" />
                  <span>Track</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCodeModalOpen(true)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-surface-container-highest hover:bg-surface-container-high text-on-surface rounded-lg text-body-sm font-semibold transition-all min-h-[40px] whitespace-nowrap"
                >
                  <span>View Code</span>
                  <MaterialIcon name="arrow_forward" className="text-[16px] text-primary" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Hero Greeting & Primary Get Cash CTA */}
      <section className="flex flex-col gap-3">
        <div className="space-y-1">
          <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-widest">
            On-Demand Mobile ATM • Cairo
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background tracking-tight text-balance">
            Get cash at a nearby stop or at your door.
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Bank-owned mobile ATMs with booked time slots across New Cairo, Maadi &amp; Zamalek. No queues, no empty machines.
          </p>
        </div>

        <button
          type="button"
          onClick={startPersonalOrder}
          className="w-full h-14 bg-primary hover:bg-primary-container active:scale-[0.99] text-on-primary rounded-xl font-headline-sm text-headline-sm font-bold flex items-center justify-between px-5 shadow-md transition-all"
        >
          <span className="flex items-center gap-2.5">
            <MaterialIcon name="payments" className="text-[24px]" />
            <span>Get cash</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="font-label-numeric text-label-numeric uppercase text-on-primary/90 font-medium tracking-wider">
              Book Slot
            </span>
            <MaterialIcon name="chevron_right" className="text-[20px]" />
          </span>
        </button>
      </section>

      {/* Linked Payment Source Strip */}
      <button
        type="button"
        onClick={() => navigateTab('profile')}
        className="w-full text-left bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
            <MaterialIcon name="credit_card" className="text-[20px]" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant font-semibold">
              Active Funding Source
            </span>
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-headline-sm text-body-lg font-semibold text-on-surface truncate">
                {defaultPayment.title}
              </span>
              <span className="font-label-numeric text-label-numeric text-secondary font-medium tracking-wider shrink-0">
                {defaultPayment.subtitle.includes('4812') ? '•• 4812' : ''}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right shrink-0 pl-2">
          <span className="font-label-caps text-label-caps uppercase text-primary font-bold bg-primary/10 px-2.5 py-1 rounded">
            Verified
          </span>
        </div>
      </button>

      {/* The Three Stop Mode Cards */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="font-headline-sm text-headline-sm text-on-background font-semibold">
            Choose a Stop Type
          </h3>
          <span className="font-label-caps text-label-caps text-secondary uppercase font-semibold">
            Booked Slots
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {/* Card 1: Join a group stop near you */}
          <button
            type="button"
            onClick={() => navigateTab('group-stops')}
            className="group w-full text-left bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-all active:bg-surface-container-low"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <MaterialIcon name="groups" className="text-[20px]" />
                </div>
                <span className="font-label-caps text-label-caps uppercase text-primary font-bold tracking-wider">
                  Shared Stop
                </span>
              </div>
              <span className="font-label-numeric text-label-numeric font-bold text-on-surface bg-surface-container px-2 py-0.5 rounded whitespace-nowrap">
                From EGP 25/person
              </span>
            </div>
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              Join a group stop near you
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 mb-3">
              Split the EGP 250 stop cost with nearby students or coworkers. Reaches EGP 25 at 10 people.
            </p>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {ASSETS.attendees.map((src, i) => (
                    <ResilientImage
                      key={i}
                      src={src}
                      alt={`Group member ${i + 1}`}
                      className="w-7 h-7 rounded-full object-cover shadow-sm bg-surface-container ring-2 ring-surface-container-lowest"
                      fallbackIcon="person"
                    />
                  ))}
                </div>
                <span className="font-label-numeric text-label-numeric font-semibold text-secondary">
                  8 of 10 at AUC Gate 4
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <MaterialIcon name="arrow_forward" className="text-[18px]" />
              </div>
            </div>
          </button>

          {/* Card 2: Order to my location (EGP 100) */}
          <button
            type="button"
            onClick={startPersonalOrder}
            className="group w-full text-left bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-all active:bg-surface-container-low"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                  <MaterialIcon name="near_me" className="text-[20px]" />
                </div>
                <span className="font-label-caps text-label-caps uppercase text-secondary font-bold tracking-wider">
                  Personal Order
                </span>
              </div>
              <span className="font-label-numeric text-label-numeric font-bold text-on-primary bg-primary px-2 py-0.5 rounded whitespace-nowrap">
                EGP 100 flat
              </span>
            </div>
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              Order to my location (EGP 100)
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 mb-3">
              Book a mobile ATM vehicle directly to your building or street corner inside a reserved time slot.
            </p>
            <div className="flex items-center justify-between pt-1 text-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <MaterialIcon name="timer" className="text-[18px] text-primary" />
                <span className="font-label-numeric text-label-numeric font-medium text-on-surface">
                  ASAP or scheduled slot
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <MaterialIcon name="arrow_forward" className="text-[18px]" />
              </div>
            </div>
          </button>

          {/* Card 3: My company stop (Fictional org) */}
          <button
            type="button"
            onClick={startCorporateOrder}
            className="group w-full text-left bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-all active:bg-surface-container-low"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <MaterialIcon name="apartment" className="text-[20px]" />
                </div>
                <span className="font-label-caps text-label-caps uppercase text-primary font-bold tracking-wider">
                  Contract Stop
                </span>
              </div>
              <span className="font-label-caps text-label-caps uppercase font-bold text-primary bg-primary/10 px-2 py-0.5 rounded whitespace-nowrap">
                Free for Staff
              </span>
            </div>
            <div className="mb-1">
              <div className="font-label-numeric text-label-caps text-secondary font-semibold uppercase tracking-wider">
                Organization Stop
              </div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                My company stop · NileTech Towers
              </h4>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-3">
              Billed to NileTech Towers, New Cairo • Free for employees • Booked slots 12:00 PM – 2:00 PM.
            </p>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5 text-on-surface-variant">
                <MaterialIcon name="schedule" className="text-[18px] text-primary" />
                <span className="font-label-numeric text-label-numeric font-medium text-on-surface">
                  Next Slot: Today 12:00 PM
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <MaterialIcon name="arrow_forward" className="text-[18px]" />
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* Active Fleet Status Bar */}
      <section className="bg-surface-container-low rounded-xl p-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative flex items-center justify-center w-3 h-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </div>
          <span className="font-body-sm text-body-sm font-semibold text-on-surface truncate">
            8 Mobile ATM Vehicles Active in Cairo
          </span>
        </div>
        <span className="font-label-numeric text-label-numeric text-secondary whitespace-nowrap shrink-0">
          No Queues
        </span>
      </section>

      {/* Quick Code Modal */}
      {codeModalOpen && activeReservation && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCodeModalOpen(false);
          }}
        >
          <div className="w-full max-w-[430px] bg-surface-container-lowest rounded-t-2xl p-6 space-y-4 shadow-2xl">
            <div className="w-12 h-1 bg-surface-container-highest rounded-full mx-auto" />
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-caps text-label-caps uppercase text-primary font-bold">
                  ATM Terminal Verification
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mt-0.5">
                  {activeReservation.vanName} Code
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close Code Modal"
                onClick={() => setCodeModalOpen(false)}
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="bg-surface-container-low rounded-xl p-4 flex flex-col items-center justify-center space-y-1">
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-widest">
                One-Time Withdrawal Code
              </span>
              <div className="font-code-otp-mobile text-code-otp-mobile text-primary tracking-widest font-bold">
                {activeReservation.otpDigits.slice(0, 3).join('')}{' '}
                {activeReservation.otpDigits.slice(3, 6).join('')}
              </div>
              <span className="font-label-numeric text-label-numeric text-secondary font-medium">
                Enter this code at the CashGo machine
              </span>
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Stop Location</span>
                <span className="font-semibold text-on-surface">
                  {activeReservation.location}, Cairo
                </span>
              </div>
              <div className="flex justify-between font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Withdrawal Amount</span>
                <span className="font-label-numeric font-bold text-on-surface">
                  EGP {activeReservation.amount.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Payment Source</span>
                <span className="font-label-numeric text-secondary">
                  {activeReservation.paymentLabel}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setCodeModalOpen(false);
                  pushStack('tracking');
                }}
                className="h-12 bg-surface-container hover:bg-surface-container-high text-on-surface rounded-xl font-headline-sm text-body-md font-semibold flex items-center justify-center gap-1.5"
              >
                <MaterialIcon name="map" className="text-[18px] text-primary" />
                <span>Track Vehicle</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCodeModalOpen(false);
                  pushStack('withdraw-code');
                }}
                className="h-12 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-headline-sm text-body-md font-semibold flex items-center justify-center gap-1.5"
              >
                <MaterialIcon name="pin" className="text-[18px]" />
                <span>Withdraw Screen</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
