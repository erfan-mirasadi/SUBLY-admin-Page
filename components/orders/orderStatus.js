export const ORDER_STATUSES = [
  { value: "pending", label: "در انتظار بررسی" },
  { value: "awaiting_payment", label: "آماده پرداخت" },
  { value: "processing", label: "در حال انجام" },
  { value: "completed", label: "انجام شد" },
  { value: "canceled", label: "لغو شد" },
];

export const PAYMENT_LABELS = {
  unpaid: "پرداخت نشده",
  receipt_submitted: "رسید ارسال شده",
  paid: "پرداخت تایید شد",
};
