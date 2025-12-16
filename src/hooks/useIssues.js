// client/src/hooks/useIssues.js
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api.js";

export const useIssues = (params = {}) => {
  return useQuery({
    queryKey: ["issues", params],
    queryFn: async () => {
      const res = await api.get("/issues", { params });
      return res.data;
    },
    keepPreviousData: true, // Smooth pagination
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};