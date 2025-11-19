import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { communityApi } from '../services/api';
import { Community } from '../data/mockData';

export const useCommunities = () => {
  const queryClient = useQueryClient();

  const {
    data: communities = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['communities'],
    queryFn: communityApi.getCommunities
  });

  const createMutation = useMutation({
    mutationFn: (data: Omit<Community, 'id'>) => communityApi.createCommunity(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['communities'] });
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Community> }) =>
      communityApi.updateCommunity(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['communities'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => communityApi.deleteCommunity(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['communities'] });
    }
  });

  return {
    communities,
    isLoading,
    error,
    refetch,
    createCommunity: createMutation.mutate,
    updateCommunity: updateMutation.mutate,
    deleteCommunity: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createError: createMutation.error,
    updateError: updateMutation.error,
    deleteError: deleteMutation.error
  };
};
