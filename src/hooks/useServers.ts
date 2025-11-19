import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serverApi } from '../services/api';
import { Server } from '../data/mockData';

export const useServers = () => {
  const queryClient = useQueryClient();

  const {
    data: servers = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['servers'],
    queryFn: serverApi.getServers
  });

  const createMutation = useMutation({
    mutationFn: (data: Omit<Server, 'id'>) => serverApi.createServer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['servers'] });
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Server> }) =>
      serverApi.updateServer(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['servers'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => serverApi.deleteServer(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['servers'] });
    }
  });

  return {
    servers,
    isLoading,
    error,
    refetch,
    createServer: createMutation.mutate,
    updateServer: updateMutation.mutate,
    deleteServer: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending
  };
};
