/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  addFacility,
  fetchFacilities,
} from "../features/facilities/facilitiesSlice";
import type { CreateFacilityRequest, FacilityType } from "../types";
import { Link } from "react-router-dom";

const initialForm: CreateFacilityRequest = {
  facilityID: "",
  name: "",
  type: "FARM",
  address: { fullText: "", latitude: 0, longitude: 0 },
};

const FacilitiesPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((s) => s.facilities);
  const [form, setForm] = useState<CreateFacilityRequest>(initialForm);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    dispatch(fetchFacilities());
  }, [dispatch]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(addFacility(form));
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "type") {
      setForm((prev) => ({ ...prev, type: value as FacilityType }));
    } else if (name === "fullText") {
      setForm((prev) => ({
        ...prev,
        address: { ...prev.address, fullText: value },
      }));
    } else if (name === "latitude" || name === "longitude") {
      setForm((prev) => ({
        ...prev,
        address: { ...prev.address, [name]: Number(value) },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value } as any));
    }
  };
  return (
    <div className="space-y-8">
      <div className="rounded-lg bg-white p-6 shadow">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Danh sách cơ sở</h2>
          <div className="flex items-center gap-3">
            {loading && (
              <span className="text-sm text-gray-500">Đang tải...</span>
            )}
            <button
              className="rounded-md bg-green-600 px-4 py-2 text-white font-semibold"
              onClick={() => setShowCreate(true)}
            >
              Tạo mới
            </button>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-3 py-2">Mã</th>
                <th className="px-3 py-2">Tên</th>
                <th className="px-3 py-2">Loại</th>
                <th className="px-3 py-2">Trạng thái</th>
                <th className="px-3 py-2">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {items.map((f) => (
                <tr key={f.id} className="border-t">
                  <td className="px-3 py-2 font-mono">{f.facilityID}</td>
                  <td className="px-3 py-2">{f.name}</td>
                  <td className="px-3 py-2">{f.type}</td>
                  <td className="px-3 py-2">{f.status}</td>
                  <td className="px-3 py-2">
                    <Link
                      to={`/facilities/${f.facilityID}`}
                      className="text-green-700 hover:underline"
                    >
                      Chi tiết
                    </Link>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-3 py-6 text-center text-gray-500"
                  >
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Thêm cơ sở</h2>
              <button
                className="rounded-md px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => setShowCreate(false)}
              >
                Đóng
              </button>
            </div>
            <form
              className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
              onSubmit={onSubmit}
            >
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Mã cơ sở (facilityID)
                </label>
                <input
                  name="facilityID"
                  value={form.facilityID}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Tên cơ sở
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Loại
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                >
                  <option value="FARM">FARM</option>
                  <option value="PROCESSOR">PROCESSOR</option>
                  <option value="WAREHOUSE">WAREHOUSE</option>
                  <option value="RETAILER">RETAILER</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">
                  Địa chỉ đầy đủ
                </label>
                <textarea
                  name="fullText"
                  value={form.address.fullText}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Latitude
                </label>
                <input
                  name="latitude"
                  type="number"
                  step="any"
                  value={form.address.latitude}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Longitude
                </label>
                <input
                  name="longitude"
                  type="number"
                  step="any"
                  value={form.address.longitude}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2"
                />
              </div>
              <div className="md:col-span-2 flex justify-end gap-3">
                <button
                  type="button"
                  className="rounded-md px-4 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => {
                    setForm(initialForm);
                    setShowCreate(false);
                  }}
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-green-600 px-4 py-2 text-white font-semibold"
                  onClick={() => setShowCreate(false)}
                >
                  Thêm
                </button>
              </div>
            </form>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default FacilitiesPage;
