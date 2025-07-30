import { useQuery } from "@tanstack/react-query";

export function useAdminAuth() {
  const { data: adminUser, isLoading } = useQuery({
    queryKey: ["/api/admin/auth"],
    retry: false,
  });

  return {
    adminUser,
    isLoading,
    isAdmin: !!adminUser,
  };
}