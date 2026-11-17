"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useI18n } from "./i18n";
import { useErrorMessage } from "./shop";
import { useToast } from "./toast";

/** Mutation that shows a toast and refreshes the given query keys on success. */
export function useAdminMutation(mutationFn, invalidate = [], onDone) {
  const qc = useQueryClient();
  const toast = useToast();
  const { t } = useI18n();
  const errorMessage = useErrorMessage();
  return useMutation({
    mutationFn,
    onSuccess: (data) => {
      invalidate.forEach((key) => qc.invalidateQueries({ queryKey: [key] }));
      toast(t("common.saved"));
      onDone?.(data);
    },
    onError: (err) => toast(errorMessage(err), "error"),
  });
}
