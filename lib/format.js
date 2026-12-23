const number = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 });
const dateTime = new Intl.DateTimeFormat("fa-IR", { dateStyle: "short", timeStyle: "short" });
const date = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" });

export const formatNumber = (value) => (value == null ? "-" : number.format(value));
export const formatToman = (value) => (value == null ? "-" : `${number.format(value)} تومان`);
export const formatDateTime = (value) => (value ? dateTime.format(new Date(value)) : "-");
export const formatDate = (value) => (value ? date.format(new Date(value)) : "-");
export const formatPeriod = (months) =>
  months === 1 ? "ماهانه" : months === 12 ? "سالانه" : months ? `${number.format(months)} ماهه` : "-";
