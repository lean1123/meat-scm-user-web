import React, { useState } from "react";
import { createUser, type CreateUserRequest } from "../api/usersApi";
import { createVehicle, type CreateVehicleRequest } from "../api/vehiclesApi";

const UserRegistrationPage: React.FC = () => {
  const [userForm, setUserForm] = useState<CreateUserRequest>({
    email: "",
    name: "",
    password: "",
    affiliation: "",
    role: "worker",
    facilityID: "",
  });

  const [vehicleForm, setVehicleForm] = useState<CreateVehicleRequest>({
    plateNumber: "",
    ownerDriverID: "",
    model: "",
    specs: {
      type: "TRUCK",
      refrigerated: false,
      payloadTonnes: 0,
      volumeCBM: 0,
    },
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);

  const handleUserFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleVehicleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "type") {
      setVehicleForm((prev) => ({
        ...prev,
        specs: {
          ...prev.specs,
          type: value as "TRUCK" | "VAN" | "BIKE" | "OTHER",
        },
      }));
    } else if (["payloadTonnes", "volumeCBM"].includes(name)) {
      setVehicleForm((prev) => ({
        ...prev,
        specs: { ...prev.specs, [name]: Number(value) },
      }));
    } else if (name === "refrigerated") {
      setVehicleForm((prev) => ({
        ...prev,
        specs: { ...prev.specs, refrigerated: value === "true" },
      }));
    } else {
      setVehicleForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const submitUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg(null);
    try {
      const res = await createUser(userForm);
      setSubmitMsg(res.message || "Tạo tài khoản thành công");
      if (userForm.role.toLowerCase() === "driver" && vehicleForm.plateNumber) {
        await createVehicle({
          ...vehicleForm,
          ownerDriverID: res.enrollmentID,
        });
      }
      setUserForm({
        email: "",
        name: "",
        password: "",
        affiliation: "",
        role: "worker",
        facilityID: "",
      });
      setVehicleForm({
        plateNumber: "",
        ownerDriverID: "",
        model: "",
        specs: {
          type: "TRUCK",
          refrigerated: false,
          payloadTonnes: 0,
          volumeCBM: 0,
        },
      });
    } catch (err: unknown) {
      let message = "Tạo tài khoản thất bại";
      if (typeof err === "object" && err) {
        const maybeResp = (
          err as { response?: { data?: { message?: string } } }
        ).response;
        if (maybeResp?.data?.message) message = maybeResp.data.message;
      }
      setSubmitMsg(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-xl font-semibold mb-4">User Registration</h1>
      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        onSubmit={submitUser}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            name="email"
            value={userForm.email}
            onChange={handleUserFormChange}
            className="mt-1 w-full rounded-md border px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Tên</label>
          <input
            name="name"
            value={userForm.name}
            onChange={handleUserFormChange}
            className="mt-1 w-full rounded-md border px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Mật khẩu
          </label>
          <input
            name="password"
            type="password"
            value={userForm.password}
            onChange={handleUserFormChange}
            className="mt-1 w-full rounded-md border px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Affiliation
          </label>
          <input
            name="affiliation"
            value={userForm.affiliation}
            onChange={handleUserFormChange}
            className="mt-1 w-full rounded-md border px-3 py-2"
            placeholder="meatsupplyorg.carrier"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Role
          </label>
          <select
            name="role"
            value={userForm.role}
            onChange={handleUserFormChange}
            className="mt-1 w-full rounded-md border px-3 py-2"
          >
            <option value="worker">worker</option>
            <option value="driver">driver</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Facility ID
          </label>
          <input
            name="facilityID"
            value={userForm.facilityID}
            onChange={handleUserFormChange}
            className="mt-1 w-full rounded-md border px-3 py-2"
          />
        </div>

        {userForm.role.toLowerCase() === "driver" && (
          <div className="md:col-span-2 mt-2 border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">
              Đăng ký phương tiện (tuỳ chọn)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Biển số
                </label>
                <input
                  name="plateNumber"
                  value={vehicleForm.plateNumber}
                  onChange={handleVehicleFormChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Model
                </label>
                <input
                  name="model"
                  value={vehicleForm.model}
                  onChange={handleVehicleFormChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Loại
                </label>
                <select
                  name="type"
                  value={vehicleForm.specs.type}
                  onChange={handleVehicleFormChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                >
                  <option value="TRUCK">TRUCK</option>
                  <option value="VAN">VAN</option>
                  <option value="BIKE">BIKE</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Refrigerated
                </label>
                <select
                  name="refrigerated"
                  value={vehicleForm.specs.refrigerated ? "true" : "false"}
                  onChange={handleVehicleFormChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                >
                  <option value="false">Không</option>
                  <option value="true">Có</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Payload (t)
                </label>
                <input
                  name="payloadTonnes"
                  type="number"
                  step="any"
                  value={vehicleForm.specs.payloadTonnes}
                  onChange={handleVehicleFormChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Volume (CBM)
                </label>
                <input
                  name="volumeCBM"
                  type="number"
                  step="any"
                  value={vehicleForm.specs.volumeCBM}
                  onChange={handleVehicleFormChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                />
              </div>
            </div>
          </div>
        )}

        <div className="md:col-span-2 flex justify-end gap-3">
          <button
            type="reset"
            className="rounded-md px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            Làm lại
          </button>
          <button
            type="submit"
            className="rounded-md bg-green-600 px-4 py-2 text-white font-semibold"
            disabled={submitting}
          >
            {submitting ? "Đang tạo..." : "Tạo"}
          </button>
        </div>
      </form>
      {submitMsg && <p className="mt-2 text-sm text-gray-700">{submitMsg}</p>}
    </div>
  );
};

export default UserRegistrationPage;
