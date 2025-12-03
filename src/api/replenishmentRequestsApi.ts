import apiClient from "./apiClient";
import type { ReplenishmentRequest } from "../types";

export async function getReplenishmentRequests(): Promise<
  ReplenishmentRequest[]
> {
  const res = await apiClient.get<ReplenishmentRequest[]>(
    "/replenishment-requests/superadmin",
    { withCredentials: true, withXSRFToken: true }
  );
  return res.data;
}
