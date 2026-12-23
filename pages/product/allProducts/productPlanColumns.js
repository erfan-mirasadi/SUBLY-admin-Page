import { PLAN_STATUSES } from "@/components/pricing/planStatus";
import { formatDateTime, formatPeriod } from "@/lib/format";

export const productPlanColumns = [
  { accessorKey: "id", header: "شناسه" },
  { accessorKey: "title", header: "عنوان پلن" },
  { accessorKey: "months", header: "مدت", cell: ({ row }) => formatPeriod(row.original.months) },
  {
    accessorKey: "status",
    header: "وضعیت",
    cell: ({ row }) => PLAN_STATUSES.find(({ value }) => value === row.original.status)?.label,
  },
  {
    accessorKey: "created_at",
    header: "تاریخ ایجاد",
    cell: ({ row }) => formatDateTime(row.original.created_at),
  },
];
