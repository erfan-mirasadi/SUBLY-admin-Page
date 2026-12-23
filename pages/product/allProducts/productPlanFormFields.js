import { PLAN_STATUSES } from "@/components/pricing/planStatus";

// Prices are not typed here: they are calculated on the pricing page.
export const productPlanFormFields = [
  { name: "title", label: "عنوان پلن", required: true, placeholder: "مثلا ماهانه" },
  { name: "months", label: "مدت (ماه)", required: true, type: "number", placeholder: "۱ یا ۱۲" },
  { name: "status", label: "وضعیت", required: true, type: "select", options: PLAN_STATUSES },
  {
    name: "product_entry_id",
    label: "شناسه ورودی محصول",
    required: true,
    readOnly: true,
  },
  { name: "id", label: "شناسه", readOnly: true },
  { name: "created_at", label: "تاریخ ایجاد", readOnly: true },
];
