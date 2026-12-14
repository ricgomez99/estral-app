import { IAnimal } from "@/types/mock-types";
import useTabQuery from "./useTabQuery";
import { getAnimals } from "@/lib/supabase-data-management/data-fetching";

export default function useRawAnimalsData(userId: string) {
  const {
    data: animals,
    isLoading,
    error,
    isRefetching,
    refetch,
  } = useTabQuery<IAnimal[]>({
    queryKey: ["animals", userId],
    queryFn: async () => {
      const data = await getAnimals(userId);
      return data;
    },
    enabled: !!userId,
  });

  return { animals, isLoading, error, isRefetching, refetch };
}
