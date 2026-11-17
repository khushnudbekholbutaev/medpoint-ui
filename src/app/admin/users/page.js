"use client";

import { useQuery } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { UserStatus } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { useAdminMutation } from "@/lib/useAdminMutation";
import PageHeader from "@/components/admin/PageHeader";
import { IconButton, RowActions, Table, Td } from "@/components/admin/Table";
import { Badge, ErrorState, Spinner } from "@/components/ui";

export default function AdminUsersPage() {
  const { t } = useI18n();
  const { userId } = useAuth();
  const users = useQuery({ queryKey: ["users"], queryFn: api.users });
  const remove = useAdminMutation(api.deleteUser, ["users"]);

  return (
    <div>
      <PageHeader title={t("admin.users")} />
      {users.isLoading ? (
        <Spinner />
      ) : users.isError ? (
        <ErrorState error={users.error} onRetry={users.refetch} />
      ) : (
        <Table head={["#", t("auth.firstName"), t("auth.phone"), t("auth.email"), t("auth.address"), t("admin.role"), t("admin.orders"), t("common.actions")]}>
          {users.data.map((u) => (
            <tr key={u.id} className="hover:bg-slate-50/60">
              <Td className="text-slate-400">{u.id}</Td>
              <Td className="font-medium text-slate-900">
                {u.firstName} {u.lastName}
              </Td>
              <Td className="whitespace-nowrap">{u.phoneNumber}</Td>
              <Td>{u.email}</Td>
              <Td>{u.address || "—"}</Td>
              <Td>
                <Badge color={u.status === UserStatus.Admin ? "blue" : "slate"}>
                  {u.status === UserStatus.Admin ? t("admin.adminRole") : t("admin.customerRole")}
                </Badge>
              </Td>
              <Td>{u.orders?.length ?? 0}</Td>
              <Td>
                <RowActions>
                  {u.id !== userId && (
                    <IconButton icon={Trash2} danger label={t("common.delete")} onClick={() => window.confirm(t("common.confirmDelete")) && remove.mutate(u.id)} />
                  )}
                </RowActions>
              </Td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}
