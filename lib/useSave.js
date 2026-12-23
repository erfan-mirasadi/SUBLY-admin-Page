import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { syncShop } from "@/services/apiShop";

/** Saves, refreshes the panel, then pushes the change to the shop when customers can see it. */
export default function useSave(save, { success = "ذخیره شد", isPublic = false, onSaved } = {}) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: save,
    onSuccess: () => {
      toast.success(success);
      queryClient.invalidateQueries();
      onSaved?.();
      if (isPublic) {
        syncShop().catch(() =>
          toast.warning("ذخیره شد، اما سایت پاسخ نداد. تغییر تا چند دقیقه دیگر در سایت دیده می‌شود.")
        );
      }
    },
    onError: (error) => toast.error(`خطا: ${error.message}`),
  });
}
