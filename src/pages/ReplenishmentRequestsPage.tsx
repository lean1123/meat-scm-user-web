import React, { useEffect, useState } from "react";
import { getReplenishmentRequests } from "../api/replenishmentRequestsApi";
import type { ReplenishmentRequest } from "../types";

const ReplenishmentRequestsPage: React.FC = () => {
  const [items, setItems] = useState<ReplenishmentRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getReplenishmentRequests();
      setItems(data);
    } catch {
      setError("Không thể tải danh sách yêu cầu nhập đơn");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Yêu cầu nhập đơn</h1>
        <button
          className="rounded-md px-3 py-2 text-sm border"
          onClick={load}
          disabled={loading}
        >
          {loading ? "Đang tải..." : "Làm mới"}
        </button>
      </div>

      {error && (
        <div className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full divide-y">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Request ID
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Facility
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Items
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Status
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Created By
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Created At
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                  Đang tải...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                  Không có yêu cầu
                </td>
              </tr>
            ) : (
              items.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm font-mono">{r.requestID}</td>
                  <td className="px-4 py-2 text-sm">
                    {r.requestingFacilityID}
                  </td>
                  <td className="px-4 py-2 text-sm">
                    <ul className="space-y-1">
                      {r.items.map((it, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="font-mono text-xs bg-gray-100 px-1 rounded">
                            {it.sku}
                          </span>
                          <span className="text-xs text-gray-600">
                            {it.quantity.value} {it.quantity.unit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="px-4 py-2 text-sm">
                    <span
                      className={
                        r.status === "PENDING"
                          ? "text-yellow-700"
                          : r.status === "APPROVED"
                          ? "text-blue-700"
                          : r.status === "FULFILLED"
                          ? "text-green-700"
                          : r.status === "REJECTED"
                          ? "text-red-700"
                          : "text-gray-600"
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm">{r.createdBy}</td>
                  <td className="px-4 py-2 text-sm">
                    {new Date(r.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReplenishmentRequestsPage;
