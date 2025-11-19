import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userApi } from '../services/api';

export const useUsers = () => {
  const queryClient = useQueryClient();

  const {
    data: users = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['users'],
    queryFn: userApi.getUsers
  });

  const updateRoleMutation = useMutation({
    mutationFn: ({ userId, newRole }: { userId: string; newRole: 'User' | 'Staff' | 'Admin' }) =>
      userApi.updateUserRole(userId, newRole),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (userId: string) => userApi.deleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });

  return {
    users,
    isLoading,
    error,
    refetch,
    updateUserRole: updateRoleMutation.mutate,
    deleteUser: deleteMutation.mutate,
    isUpdating: updateRoleMutation.isPending,
    isDeleting: deleteMutation.isPending,
    updateError: updateRoleMutation.error,
    deleteError: deleteMutation.error
  };
};
