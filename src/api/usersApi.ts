import apiClient from "./apiClient";

export interface CreateUserRequest {
  email: string;
  name: string;
  password: string;
  affiliation: string; // e.g., meatsupplyorg.carrier
  role: string; // e.g., driver | worker
  facilityID: string;
}

export interface CreateUserResponse {
  enrollmentID: string;
  facilityID: string;
  message: string;
  status: string; // success
}

export async function createUser(
  payload: CreateUserRequest
): Promise<CreateUserResponse> {
  const { data } = await apiClient.post<CreateUserResponse>(
    "/api/v1/admin/users",
    payload
  );
  return data;
}
