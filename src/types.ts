export type TabId = 'home' | 'group-stops' | 'activity' | 'profile';

export type StackScreenId =
  | 'personal-order'
  | 'amount-payment'
  | 'tracking'
  | 'group-stop-details'
  | 'withdraw-code';

export type PaymentChannelType = 'card' | 'instapay' | 'wallet';

export interface PaymentMethod {
  id: string;
  type: PaymentChannelType;
  title: string;
  subtitle: string;
  isDefault?: boolean;
}

export interface GroupStop {
  id: string;
  title: string;
  shortTitle: string;
  address: string;
  distanceLabel: string;
  distanceMeters: number;
  isWalkable: boolean;
  isToday: boolean;
  timeWindow: string;
  startsInLabel: string;
  statusBadge: string;
  statusIcon: string;
  statusTone: 'primary' | 'neutral' | 'secondary';
  joinedCount: number;
  maxCount: number;
  baseDispatchCost: number;
  currentFee: number;
  nextTierFee: number;
  nextTierNeeded: number;
  tierNote: string;
  rightFooterNote: string;
  saved: boolean;
  hasJoined: boolean;
  vanName: string;
  mapImage: string;
  etaMins: number;
}

export interface ActivityRecord {
  id: string;
  monthGroup: string;
  location: string;
  modeLabel: string;
  type: 'group' | 'doorstep';
  timestamp: string;
  amount: number;
  feeLabel: string;
  feeValue: number;
  van: string;
  paymentChannel: string;
  refCode: string;
  status: 'COMPLETED';
  icon: string;
}

export interface ActiveReservation {
  id: string;
  vanName: string;
  driverName: string;
  plateNumber: string;
  vehicleModel: string;
  location: string;
  address: string;
  timeWindow: string;
  etaMins: number;
  progressPercent: number;
  amount: number;
  fee: number;
  otpDigits: string[];
  paymentLabel: string;
  isGroupStop: boolean;
  groupJoinedCount: number;
  groupGoalCount: number;
  status: 'en-route' | 'arrived' | 'completed';
}

export interface OrderDraft {
  mode: 'personal' | 'group' | 'corporate';
  stopId?: string;
  stopName: string;
  address: string;
  accessNote: string;
  timingMode: 'asap' | 'later';
  timeSlot: string;
  fee: number;
  amount: number;
  selectedPaymentId: string;
}
