import React, { useMemo, useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { useCashGo } from '../context/CashGoContext';
import { ActivityRecord } from '../types';

type ActivityFilter = 'all' | 'group' | 'doorstep';

export const ActivityScreen: React.FC = () => {
  const { activities, showToast } = useCashGo();
  const [filter, setFilter] = useState<ActivityFilter>('all');
  const [selectedReceipt, setSelectedReceipt] = useState<ActivityRecord | null>(null);

  const filteredActivities = useMemo(() => {
    if (filter === 'all') return activities;
    return activities.filter((a) => a.type === filter);
  }, [activities, filter]);

  const groupedByMonth = useMemo(() => {
    const groups: Record<string, ActivityRecord[]> = {};
    for (const item of filteredActivities) {
      if (!groups[item.monthGroup]) groups[item.monthGroup] = [];
      groups[item.monthGroup].push(item);
    }
    return Object.entries(groups);
  }, [filteredActivities]);

  const octVolume = useMemo(() => {
    return activities
      .filter((a) => a.monthGroup === 'OCTOBER 2024')
      .reduce((acc, item) => acc + item.amount, 0);
  }, [activities]);

  const downloadReceiptFile = (rec: ActivityRecord) => {
    const content = [
      'CASHGO ATM RECEIPT',
      '========================================',
      `Reference:       ${rec.refCode}`,
      `Status:          ${rec.status}`,
      `Stop Location:   ${rec.location}`,
      `Stop Type:       ${rec.modeLabel}`,
      `Timestamp:       ${rec.timestamp}`,
      `Cash Withdrawn:  EGP ${rec.amount.toLocaleString('en-US')}.00`,
      `Stop Fee:        EGP ${rec.feeValue}.00`,
      `ATM Unit:        ${rec.van}`,
      `Payment Source:  ${rec.paymentChannel}`,
      '========================================',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CashGo-Receipt-${rec.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Receipt saved', 'download_done');
  };

  return (
    <div className="w-full px-4 pt-3 pb-8 flex flex-col gap-5">
      {/* Screen Header & Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">
              Activity
            </h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Past ATM withdrawals &amp; receipts
            </p>
          </div>
          <div className="h-9 px-3 bg-surface-container rounded-full flex items-center gap-1.5 text-primary">
            <MaterialIcon name="verified" className="text-[18px]" />
            <span className="font-label-caps text-label-caps uppercase font-semibold text-on-surface">
              Verified
            </span>
          </div>
        </div>

        {/* Segmented Tab Filter */}
        <div className="flex items-center p-1 bg-surface-container rounded-full w-full">
          {[
            { id: 'all' as ActivityFilter, label: 'All' },
            { id: 'group' as ActivityFilter, label: 'Group stops' },
            { id: 'doorstep' as ActivityFilter, label: 'Personal' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`flex-1 py-2 px-2 text-center rounded-full font-body-sm text-body-sm transition-all whitespace-nowrap min-h-[40px] ${
                  active
                    ? 'bg-surface-container-lowest shadow-sm text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Monthly Metric Summary Chip */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed shrink-0">
            <MaterialIcon name="insights" className="text-[20px]" />
          </div>
          <div className="flex flex-col">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Oct Withdrawals
            </span>
            <span className="font-headline-sm text-headline-sm text-on-surface tabular-nums">
              EGP {octVolume.toLocaleString('en-US')}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-label-caps text-label-caps text-primary uppercase font-semibold">
            Group Savings
          </span>
          <span className="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
            +EGP 140
          </span>
        </div>
      </div>

      {/* Grouped Activity Feed */}
      <div className="flex flex-col gap-5">
        {groupedByMonth.map(([month, records]) => (
          <div key={month} className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="font-label-caps text-label-caps font-semibold text-secondary tracking-widest uppercase">
                {month}
              </span>
              <span className="font-label-numeric text-label-numeric text-secondary">
                {records.length} {records.length === 1 ? 'STOP' : 'STOPS'}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {records.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface-container-lowest rounded-xl p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-primary shrink-0 mt-0.5 ${
                          item.type === 'group'
                            ? 'bg-secondary-container'
                            : 'bg-surface-container'
                        }`}
                      >
                        <MaterialIcon name={item.icon} className="text-[22px]" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">
                          {item.location}
                        </h2>
                        <div className="flex items-center gap-1.5 text-on-surface-variant flex-wrap">
                          <span className="font-body-sm text-body-sm font-medium">
                            {item.modeLabel}
                          </span>
                          <span aria-hidden="true">•</span>
                          <span className="font-body-sm text-body-sm">
                            {item.timestamp}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end shrink-0">
                      <span className="font-display-currency-mobile text-[24px] leading-[28px] text-on-surface font-bold tracking-tight tabular-nums">
                        EGP {item.amount.toLocaleString('en-US')}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 mt-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 flex flex-col gap-2 bg-surface-container-low rounded-lg p-3">
                    <div className="flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                      <span className="truncate">{item.feeLabel}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="font-label-numeric text-label-numeric text-outline uppercase tracking-wider truncate">
                        {item.refCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedReceipt(item)}
                        className="inline-flex items-center gap-1 font-body-sm text-body-sm font-semibold text-primary hover:text-primary-container whitespace-nowrap shrink-0 min-h-[36px]"
                      >
                        <MaterialIcon name="receipt_long" className="text-[18px]" />
                        <span>View Receipt</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Verified Receipt Modal Sheet */}
      {selectedReceipt && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-inverse-surface/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedReceipt(null);
          }}
        >
          <div className="w-full max-w-[430px] bg-surface-container-lowest rounded-t-2xl p-6 flex flex-col space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-primary font-bold">
                <MaterialIcon name="receipt" className="text-[22px]" />
                <span className="font-headline-sm text-headline-sm">
                  ATM Withdrawal Receipt
                </span>
              </div>
              <button
                type="button"
                aria-label="Close receipt modal"
                onClick={() => setSelectedReceipt(null)}
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant"
              >
                <MaterialIcon name="close" className="text-[18px]" />
              </button>
            </div>

            <div className="bg-surface-container-low rounded-xl p-4 flex flex-col space-y-2.5">
              <div className="text-center py-2">
                <span className="font-label-caps text-label-caps uppercase text-secondary">
                  Cash Withdrawn
                </span>
                <div className="font-display-currency-mobile text-display-currency-mobile text-primary font-bold tabular-nums">
                  EGP {selectedReceipt.amount.toLocaleString('en-US')}
                </div>
              </div>
              <div className="flex justify-between py-1 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Stop Location</span>
                <span className="font-semibold text-on-surface">
                  {selectedReceipt.location}
                </span>
              </div>
              <div className="flex justify-between py-1 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Time</span>
                <span className="font-label-numeric text-label-numeric text-on-surface">
                  {selectedReceipt.timestamp}
                </span>
              </div>
              <div className="flex justify-between py-1 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Stop Fee</span>
                <span className="font-semibold text-on-surface">
                  EGP {selectedReceipt.feeValue}
                </span>
              </div>
              <div className="flex justify-between py-1 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Mobile ATM Unit</span>
                <span className="font-label-numeric text-label-numeric text-on-surface">
                  {selectedReceipt.van}
                </span>
              </div>
              <div className="flex justify-between py-1 font-body-sm text-body-sm">
                <span className="text-on-surface-variant">Paid From</span>
                <span className="font-semibold text-on-surface">
                  {selectedReceipt.paymentChannel}
                </span>
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(`https://cashgo.eg/receipts/${selectedReceipt.id}`)
                    .catch(() => {});
                  setSelectedReceipt(null);
                  showToast('Receipt link copied', 'content_copy');
                }}
                className="flex-1 h-12 bg-surface-container text-on-surface rounded-lg font-headline-sm text-body-md font-semibold flex items-center justify-center gap-1.5"
              >
                <MaterialIcon name="share" className="text-[20px]" />
                <span>Share</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadReceiptFile(selectedReceipt);
                  setSelectedReceipt(null);
                }}
                className="flex-1 h-12 bg-primary text-on-primary rounded-lg font-headline-sm text-body-md font-semibold flex items-center justify-center gap-1.5"
              >
                <MaterialIcon name="file_download" className="text-[20px]" />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
