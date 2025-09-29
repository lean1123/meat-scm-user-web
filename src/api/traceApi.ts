import apiClient from "./apiClient";

export const traceAsset = (unitId: string) => {
  return apiClient.get(`/assets/${unitId}/trace`, {
    withCredentials: true,
  });
};
