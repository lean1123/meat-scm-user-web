import apiClient from "./apiClient";

export type VehicleType = "TRUCK" | "VAN" | "BIKE" | "OTHER";

export interface VehicleSpecs {
  type: VehicleType;
  refrigerated: boolean;
  payloadTonnes: number;
  volumeCBM: number;
}

export interface CreateVehicleRequest {
  plateNumber: string;
  ownerDriverID: string;
  model: string;
  specs: VehicleSpecs;
}

export interface CreateVehicleResponse {
  id: string;
  vehicleID: string;
}

export async function createVehicle(
  payload: CreateVehicleRequest
): Promise<CreateVehicleResponse> {
  const { data } = await apiClient.post<CreateVehicleResponse>(
    "/api/v1/admin/vehicles",
    payload
  );
  return data;
}
