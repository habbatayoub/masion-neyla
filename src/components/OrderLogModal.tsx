import React from 'react';
import { Download, Trash2, X } from 'lucide-react';
import { COPY } from '../data/storeData';
import { Language, OrderRecord } from '../types/store';

interface OrderLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  orders: OrderRecord[];
  onClearOrders: () => void;
}

export const OrderLogModal: React.FC<OrderLogModalProps> = ({
  isOpen,
  onClose,
  lang,
  orders,
  onClearOrders,
}) => {
  if (!isOpen) return null;

  const t = COPY[lang];

  const handleDownloadCsv = () => {
    if (orders.length === 0) return;

    const headers = [
      'Order Ref',
      'Date',
      'Customer Name',
      'Phone',
      'City',
      'Address',
      'Items',
      'Qty',
      'Total (MAD)',
      'Payment Method',
      'Notes',
      'Status',
    ];

    const escapeCsv = (val: string | number) => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const rows = orders.map((order) =>
      [
        order.orderNumber,
        order.createdAt,
        order.customerName,
        order.phone,
        order.city,
        order.address,
        order.itemsSummary,
        order.totalQuantity,
        order.totalMad,
        order.paymentMethod,
        order.notes,
        order.status,
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'maison-nelya-orders.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-log-title"
    >
      <div className="bg-white border border-[#E5E3DF] max-w-5xl w-full max-h-[85vh] flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-[#E5E3DF] flex items-start justify-between gap-4">
          <div>
            <h2
              id="order-log-title"
              className="font-editorial text-2xl text-[#212121]"
            >
              {t.orderLog.title}
            </h2>
            <p className="text-xs text-[#6E6A66] mt-1">{t.orderLog.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.orderLog.close}
            className="w-10 h-10 flex items-center justify-center border border-[#E5E3DF] text-[#212121] hover:bg-[#F5F5F4] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {orders.length === 0 ? (
            <p className="text-sm text-[#57534E] py-8 text-center">
              {t.orderLog.empty}
            </p>
          ) : (
            <div className="overflow-x-auto border border-[#E5E3DF]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F5F4] text-[#4A4643] border-b border-[#E5E3DF]">
                  <tr>
                    <th className="py-3 px-3 font-semibold">{t.orderLog.columns.orderId}</th>
                    <th className="py-3 px-3 font-semibold">{t.orderLog.columns.date}</th>
                    <th className="py-3 px-3 font-semibold">{t.orderLog.columns.customer}</th>
                    <th className="py-3 px-3 font-semibold">{t.orderLog.columns.city}</th>
                    <th className="py-3 px-3 font-semibold">{t.orderLog.columns.items}</th>
                    <th className="py-3 px-3 font-semibold">{t.orderLog.columns.total}</th>
                    <th className="py-3 px-3 font-semibold">{t.orderLog.columns.status}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E3DF] tabular-nums">
                  {orders.map((order) => (
                    <tr key={order.orderNumber} className="hover:bg-[#FAF9F7]">
                      <td className="py-3 px-3 font-semibold text-[#212121] whitespace-nowrap">
                        {order.orderNumber}
                      </td>
                      <td className="py-3 px-3 text-[#6E6A66] whitespace-nowrap">
                        {order.createdAt}
                      </td>
                      <td className="py-3 px-3 text-[#212121]">
                        <div className="font-medium">{order.customerName}</div>
                        <div className="text-[#6E6A66]">{order.phone}</div>
                      </td>
                      <td className="py-3 px-3 text-[#4A4643]">
                        <div>{order.city}</div>
                        <div className="text-[#6E6A66] max-w-[180px] truncate">
                          {order.address}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#4A4643] max-w-[220px]">
                        {order.itemsSummary}
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#212121] whitespace-nowrap">
                        {order.totalMad} MAD
                      </td>
                      <td className="py-3 px-3 text-[#3B2319] font-medium whitespace-nowrap">
                        {order.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#E5E3DF] bg-[#FAF9F7] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadCsv}
              disabled={orders.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#212121] hover:bg-[#3B2319] disabled:opacity-40 text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.orderLog.exportCsv}</span>
            </button>
            <button
              type="button"
              onClick={onClearOrders}
              disabled={orders.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E5E3DF] bg-white hover:border-[#212121] disabled:opacity-40 text-[#212121] text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.orderLog.clearDemo}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-medium text-[#4A4643] hover:text-[#212121] cursor-pointer"
          >
            {t.orderLog.close}
          </button>
        </div>
      </div>
    </div>
  );
};
