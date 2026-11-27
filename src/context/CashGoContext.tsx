import React, { createContext, useCallback, useContext, useState } from 'react';
import {
  ASSETS,
  INITIAL_ACTIVITIES,
  INITIAL_GROUP_STOPS,
  INITIAL_ORDER_DRAFT,
  INITIAL_PAYMENT_METHODS,
  INITIAL_RESERVATION,
  computeGroupFee,
} from '../data/initialData';
import {
  ActiveReservation,
  ActivityRecord,
  GroupStop,
  OrderDraft,
  PaymentChannelType,
  PaymentMethod,
  StackScreenId,
  TabId,
} from '../types';

interface ToastState {
  message: string;
  icon: string;
}

interface CashGoContextValue {
  activeTab: TabId;
  stackHistory: StackScreenId[];
  currentStackScreen: StackScreenId | null;
  activeReservation: ActiveReservation | null;
  groupStops: GroupStop[];
  selectedGroupStopId: string;
  paymentMethods: PaymentMethod[];
  activities: ActivityRecord[];
  orderDraft: OrderDraft;
  toast: ToastState | null;

  navigateTab: (tab: TabId) => void;
  pushStack: (screen: StackScreenId) => void;
  popStack: () => void;
  clearStack: () => void;
  showToast: (message: string, icon?: string) => void;

  startPersonalOrder: () => void;
  startCorporateOrder: () => void;
  openGroupStopDetails: (stopId: string) => void;
  startGroupOrderFromStop: (stopId: string) => void;
  updateOrderDraft: (patch: Partial<OrderDraft>) => void;
  confirmBooking: () => void;
  toggleSaveStop: (stopId: string) => void;
  joinGroupStopDirect: (stopId: string) => void;
  createGroupStop: (location: string, windowLabel: string) => void;
  addPaymentMethod: (type: PaymentChannelType, title: string, subtitle: string) => void;
  setDefaultPaymentMethod: (id: string) => void;
  cancelActiveReservation: () => void;
  toggleArrivalStatus: () => void;
  refreshOtpCode: () => void;
  completeWithdrawal: () => void;
}

const CashGoContext = createContext<CashGoContextValue | null>(null);

function generateSixDigits(): string[] {
  return Array.from({ length: 6 }, () => String(Math.floor(Math.random() * 10)));
}

export const CashGoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [stackHistory, setStackHistory] = useState<StackScreenId[]>([]);
  const [activeReservation, setActiveReservation] = useState<ActiveReservation | null>(
    INITIAL_RESERVATION
  );
  const [groupStops, setGroupStops] = useState<GroupStop[]>(INITIAL_GROUP_STOPS);
  const [selectedGroupStopId, setSelectedGroupStopId] = useState<string>('auc-gate-4');
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(INITIAL_PAYMENT_METHODS);
  const [activities, setActivities] = useState<ActivityRecord[]>(INITIAL_ACTIVITIES);
  const [orderDraft, setOrderDraft] = useState<OrderDraft>(INITIAL_ORDER_DRAFT);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string, icon = 'check_circle') => {
    setToast({ message, icon });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2600);
  }, []);

  const navigateTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    setStackHistory([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const pushStack = useCallback((screen: StackScreenId) => {
    setStackHistory((prev) => [...prev, screen]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const popStack = useCallback(() => {
    setStackHistory((prev) => prev.slice(0, -1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearStack = useCallback(() => {
    setStackHistory([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startPersonalOrder = useCallback(() => {
    setOrderDraft((prev) => ({
      ...prev,
      mode: 'personal',
      stopId: undefined,
      stopName: 'Personal Door-to-Door ATM Slot',
      address: prev.address || 'Villa 14, Road 218, Degla, Maadi, Cairo',
      fee: 100,
    }));
    setStackHistory(['personal-order']);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startCorporateOrder = useCallback(() => {
    setOrderDraft((prev) => ({
      ...prev,
      mode: 'corporate',
      stopId: 'niletech-towers',
      stopName: 'NileTech Towers • Contract Stop',
      address: 'NileTech Towers, Fifth Settlement, New Cairo',
      fee: 0,
      amount: 2000,
    }));
    setStackHistory(['amount-payment']);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openGroupStopDetails = useCallback((stopId: string) => {
    setSelectedGroupStopId(stopId);
    setStackHistory((prev) => [...prev, 'group-stop-details']);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startGroupOrderFromStop = useCallback(
    (stopId: string) => {
      const stop = groupStops.find((s) => s.id === stopId);
      if (!stop) return;
      setOrderDraft((prev) => ({
        ...prev,
        mode: 'group',
        stopId: stop.id,
        stopName: `${stop.shortTitle} • Shared Group Slot`,
        address: stop.address,
        fee: stop.currentFee,
      }));
      setStackHistory((prev) => [...prev, 'amount-payment']);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [groupStops]
  );

  const updateOrderDraft = useCallback((patch: Partial<OrderDraft>) => {
    setOrderDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const confirmBooking = useCallback(() => {
    const selectedMethod =
      paymentMethods.find((m) => m.id === orderDraft.selectedPaymentId) || paymentMethods[0];
    const isGroup = orderDraft.mode === 'group';
    const matchedStop = orderDraft.stopId
      ? groupStops.find((s) => s.id === orderDraft.stopId)
      : undefined;

    let finalJoined = matchedStop ? matchedStop.joinedCount : 8;
    let finalFee = orderDraft.fee;

    if (matchedStop && !matchedStop.hasJoined) {
      finalJoined = matchedStop.joinedCount + 1;
      finalFee = computeGroupFee(finalJoined);
      setGroupStops((prev) =>
        prev.map((s) => {
          if (s.id !== matchedStop.id) return s;
          const nextJoined = s.joinedCount + 1;
          const recalculatedFee = computeGroupFee(nextJoined);
          const remaining = Math.max(0, 10 - nextJoined);
          return {
            ...s,
            joinedCount: nextJoined,
            currentFee: recalculatedFee,
            nextTierNeeded: remaining,
            tierNote:
              remaining > 0
                ? `Invite ${remaining} more to drop it to EGP 25`
                : 'Target reached · EGP 25 lowest rate locked',
            hasJoined: true,
          };
        })
      );
    }

    const newReservation: ActiveReservation = {
      id: `res-${Date.now()}`,
      vanName: isGroup ? 'Mobile ATM Vehicle #04' : 'Mobile ATM Vehicle #02',
      driverName: 'Operator Tarek M.',
      plateNumber: 'ق ب ج 4921',
      vehicleModel: 'Bank-Owned ATM Unit',
      location:
        orderDraft.mode === 'personal'
          ? orderDraft.address.split(',')[0]
          : orderDraft.mode === 'corporate'
          ? 'NileTech Towers, New Cairo'
          : matchedStop?.shortTitle || 'AUC Gate 4',
      address: orderDraft.address,
      timeWindow:
        orderDraft.timingMode === 'later'
          ? orderDraft.timeSlot
          : matchedStop
          ? matchedStop.timeWindow.replace(' today', '')
          : '14:15 – 14:30',
      etaMins: orderDraft.timingMode === 'later' ? 45 : matchedStop?.etaMins || 12,
      progressPercent: 74,
      amount: orderDraft.amount,
      fee: finalFee,
      otpDigits: generateSixDigits(),
      paymentLabel: `${selectedMethod.title.split(' ')[0]} ${selectedMethod.subtitle.slice(-8)}`,
      isGroupStop: isGroup,
      groupJoinedCount: finalJoined,
      groupGoalCount: matchedStop?.maxCount || 10,
      status: 'en-route',
    };

    setActiveReservation(newReservation);
    setStackHistory(['tracking']);
    showToast('Booking confirmed! Tracking Mobile ATM vehicle.', 'local_shipping');
  }, [orderDraft, paymentMethods, groupStops, showToast]);

  const toggleSaveStop = useCallback(
    (stopId: string) => {
      setGroupStops((prev) =>
        prev.map((stop) => {
          if (stop.id !== stopId) return stop;
          const nextSaved = !stop.saved;
          showToast(
            nextSaved ? `Pinned ${stop.shortTitle}` : `Removed ${stop.shortTitle} pin`,
            nextSaved ? 'bookmark_added' : 'bookmark_remove'
          );
          return { ...stop, saved: nextSaved };
        })
      );
    },
    [showToast]
  );

  const joinGroupStopDirect = useCallback(
    (stopId: string) => {
      setGroupStops((prev) =>
        prev.map((stop) => {
          if (stop.id !== stopId || stop.hasJoined) return stop;
          const nextJoined = stop.joinedCount + 1;
          const nextFee = computeGroupFee(nextJoined);
          const remaining = Math.max(0, 10 - nextJoined);
          return {
            ...stop,
            joinedCount: nextJoined,
            currentFee: nextFee,
            nextTierNeeded: remaining,
            tierNote:
              remaining > 0
                ? `Invite ${remaining} more to drop it to EGP 25`
                : 'Target reached · EGP 25 rate locked',
            hasJoined: true,
            statusBadge: 'Joined',
            statusIcon: 'check_circle',
            statusTone: 'primary',
          };
        })
      );
      const stop = groupStops.find((s) => s.id === stopId);
      if (stop) {
        showToast(`Joined ${stop.shortTitle} group stop`, 'check_circle');
      }
    },
    [groupStops, showToast]
  );

  const createGroupStop = useCallback(
    (location: string, windowLabel: string) => {
      const cleanLoc = location.trim() || 'South 90th St, New Cairo';
      const initialJoined = 4; // Min 4 so split is valid (EGP 63 <= 100); rule states 3 or fewer order personally
      const newStop: GroupStop = {
        id: `custom-${Date.now()}`,
        title: cleanLoc,
        shortTitle: cleanLoc.split(',')[0],
        address: `${cleanLoc}, Cairo`,
        distanceLabel: '250m away',
        distanceMeters: 250,
        isWalkable: true,
        isToday: windowLabel !== 'Tomorrow',
        timeWindow:
          windowLabel === 'Next 1 hr'
            ? '15:00 – 15:30 today'
            : windowLabel === 'Evening'
            ? '19:00 – 19:30 today'
            : '11:00 – 11:30 tomorrow',
        startsInLabel: windowLabel === 'Tomorrow' ? 'Tomorrow' : 'Open pool',
        statusBadge: 'Open pool',
        statusIcon: 'groups',
        statusTone: 'primary',
        joinedCount: initialJoined,
        maxCount: 10,
        baseDispatchCost: 250,
        currentFee: computeGroupFee(initialJoined),
        nextTierFee: 25,
        nextTierNeeded: 10 - initialJoined,
        tierNote: `Invite ${10 - initialJoined} more to drop it to EGP 25`,
        rightFooterNote: 'Min. 4 met',
        saved: true,
        hasJoined: true,
        vanName: 'CashGo Mobile ATM #06 • Bank-Owned Terminal',
        mapImage: ASSETS.trackingMap,
        etaMins: 28,
      };
      setGroupStops((prev) => [newStop, ...prev]);
      showToast('Group stop opened for your Cairo neighborhood!', 'groups');
    },
    [showToast]
  );

  const addPaymentMethod = useCallback(
    (type: PaymentChannelType, title: string, subtitle: string) => {
      const newMethod: PaymentMethod = {
        id: `pm-${Date.now()}`,
        type,
        title: title.trim(),
        subtitle: subtitle.trim(),
      };
      setPaymentMethods((prev) => [...prev, newMethod]);
      setOrderDraft((prev) => ({ ...prev, selectedPaymentId: newMethod.id }));
      showToast(`${newMethod.title} linked & verified`, 'credit_card');
    },
    [showToast]
  );

  const setDefaultPaymentMethod = useCallback(
    (id: string) => {
      setPaymentMethods((prev) =>
        prev.map((m) => ({
          ...m,
          isDefault: m.id === id,
        }))
      );
      showToast('Primary payment source updated', 'verified');
    },
    [showToast]
  );

  const cancelActiveReservation = useCallback(() => {
    const refundedFee = activeReservation?.fee ?? 32;
    setActiveReservation(null);
    setStackHistory([]);
    setActiveTab('home');
    showToast(`Booking cancelled. EGP ${refundedFee} refunded.`, 'currency_exchange');
  }, [activeReservation, showToast]);

  const toggleArrivalStatus = useCallback(() => {
    setActiveReservation((prev) => {
      if (!prev) return prev;
      const arriving = prev.status === 'en-route';
      return {
        ...prev,
        status: arriving ? 'arrived' : 'en-route',
        etaMins: arriving ? 0 : 12,
        progressPercent: arriving ? 100 : 74,
      };
    });
  }, []);

  const refreshOtpCode = useCallback(() => {
    setActiveReservation((prev) =>
      prev ? { ...prev, otpDigits: generateSixDigits() } : prev
    );
    showToast('New one-time code issued', 'pin');
  }, [showToast]);

  const completeWithdrawal = useCallback(() => {
    if (!activeReservation) return;
    const newRecord: ActivityRecord = {
      id: `act-${Date.now()}`,
      monthGroup: 'OCTOBER 2024',
      location: activeReservation.location,
      modeLabel: activeReservation.isGroupStop
        ? 'Group Stop'
        : activeReservation.fee === 0
        ? 'Contract Stop'
        : 'Personal Order',
      type: activeReservation.isGroupStop || activeReservation.fee === 0 ? 'group' : 'doorstep',
      timestamp: 'Just now',
      amount: activeReservation.amount,
      feeLabel: `Fee: EGP ${activeReservation.fee} • ${activeReservation.vanName.replace('Mobile ATM Vehicle ', 'ATM ')} • Paid via ${activeReservation.paymentLabel}`,
      feeValue: activeReservation.fee,
      van: activeReservation.vanName.replace('Mobile ATM Vehicle ', 'ATM '),
      paymentChannel: activeReservation.paymentLabel,
      refCode: `REF #CSH-${Math.floor(10000 + Math.random() * 89999)}-EG`,
      status: 'COMPLETED',
      icon: activeReservation.isGroupStop ? 'near_me' : 'local_shipping',
    };
    setActivities((prev) => [newRecord, ...prev]);
    setActiveReservation((prev) => (prev ? { ...prev, status: 'completed' } : prev));
    showToast('Withdrawal complete! Receipt added to Activity.', 'verified');
  }, [activeReservation, showToast]);

  const currentStackScreen =
    stackHistory.length > 0 ? stackHistory[stackHistory.length - 1] : null;

  return (
    <CashGoContext.Provider
      value={{
        activeTab,
        stackHistory,
        currentStackScreen,
        activeReservation,
        groupStops,
        selectedGroupStopId,
        paymentMethods,
        activities,
        orderDraft,
        toast,
        navigateTab,
        pushStack,
        popStack,
        clearStack,
        showToast,
        startPersonalOrder,
        startCorporateOrder,
        openGroupStopDetails,
        startGroupOrderFromStop,
        updateOrderDraft,
        confirmBooking,
        toggleSaveStop,
        joinGroupStopDirect,
        createGroupStop,
        addPaymentMethod,
        setDefaultPaymentMethod,
        cancelActiveReservation,
        toggleArrivalStatus,
        refreshOtpCode,
        completeWithdrawal,
      }}
    >
      {children}
    </CashGoContext.Provider>
  );
};

export function useCashGo(): CashGoContextValue {
  const ctx = useContext(CashGoContext);
  if (!ctx) {
    throw new Error('useCashGo must be used within CashGoProvider');
  }
  return ctx;
}
