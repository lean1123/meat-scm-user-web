import apiClient from "./apiClient";
import type { Facility, CreateFacilityRequest } from "../types";

const BASE = "admin/facilities";

export async function getFacilities(): Promise<Facility[]> {
  const { data } = await apiClient.get<Facility[]>(BASE, {
    withCredentials: true,
    withXSRFToken: true,
  });
  return data;
}

export async function getFacilityById(facilityID: string): Promise<Facility> {
  const { data } = await apiClient.get<Facility>(`${BASE}/${facilityID}`);
  return data;
}

export async function createFacility(
  payload: CreateFacilityRequest
): Promise<Facility> {
  const { data } = await apiClient.post<Facility>(BASE, payload);
  return data;
}

export async function deleteFacility(facilityID: string): Promise<void> {
  await apiClient.delete(`${BASE}/${facilityID}`);
}
