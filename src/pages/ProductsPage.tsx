import React, { useEffect, useMemo, useState } from "react";
import { createProducts, getProducts } from "../api/productsApi";
import type {
  CreateProductRequest,
  Product,
  ProductCategory,
  SourceType,
} from "../types";

const exampleProducts: CreateProductRequest[] = [
  {
    name: "Heo hơi",
    description: "Heo sống nguyên con, đạt chuẩn VietGAP.",
    unit: "piece",
    sourceType: "PORK",
    category: "RAW_MATERIAL",
    averageWeight: { value: 110, unit: "kg" },
  },
  {
    name: "Thịt ba rọi heo",
    description: "Thịt ba rọi heo được pha lóc và đóng khay 500g.",
    unit: "tray",
    sourceType: "PORK",
    category: "FINISHED_GOOD",
    averageWeight: { value: 0.5, unit: "kg" },
  },
  {
    name: "Nạc vai heo",
    description: "Thịt nạc vai heo được pha lóc và đóng khay 500g.",
    unit: "tray",
    sourceType: "PORK",
    category: "FINISHED_GOOD",
    averageWeight: { value: 0.5, unit: "kg" },
  },
  {
    name: "Bò sống",
    description: "Bò sống nguyên con, giống Angus.",
    unit: "piece",
    sourceType: "BEEF",
    category: "RAW_MATERIAL",
    averageWeight: { value: 400, unit: "kg" },
  },
  {
    name: "Thịt thăn bò Mỹ",
    description: "Thịt thăn ngoại bò Mỹ (Striploin), đóng gói hút chân không.",
    unit: "bag",
    sourceType: "BEEF",
    category: "FINISHED_GOOD",
    averageWeight: { value: 3.5, unit: "kg" },
  },
];

const ProductsPage: React.FC = () => {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [sourceType, setSourceType] = useState<SourceType | "ALL">("ALL");
  const [category, setCategory] = useState<ProductCategory | "ALL">("ALL");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);

  const emptyEntry: CreateProductRequest = {
    name: "",
    description: "",
    unit: "",
    sourceType: "PORK",
    category: "RAW_MATERIAL",
    averageWeight: { value: 0, unit: "kg" },
  };
  const [entries, setEntries] = useState<CreateProductRequest[]>([emptyEntry]);

  const queryParams = useMemo(() => {
    const params: Partial<{
      sourceType: SourceType;
      category: ProductCategory;
    }> = {};
    if (sourceType !== "ALL") params.sourceType = sourceType;
    if (category !== "ALL") params.category = category;
    return params;
  }, [sourceType, category]);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts(queryParams);
      setItems(data);
    } catch {
      setError("Không thể tải danh sách sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceType, category]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg(null);
    try {
      const sanitized = entries
        .map((it) => ({
          ...it,
          name: it.name.trim(),
          unit: it.unit.trim(),
          description: it.description?.trim() || "",
          averageWeight: {
            value: Number(it.averageWeight.value),
            unit: it.averageWeight.unit.trim() || "kg",
          },
        }))
        .filter((it) => it.name && it.unit && it.averageWeight.value > 0);
      const res = await createProducts(sanitized);
      setSubmitMsg(res.message || "Tạo sản phẩm thành công");
      await load();
    } catch {
      setSubmitMsg("Gửi dữ liệu thất bại. Kiểm tra dữ liệu và thử lại.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Products</h1>
        <button
          className="rounded-md bg-green-600 px-4 py-2 text-white font-semibold"
          onClick={() => {
            setEntries([emptyEntry]);
            setSubmitMsg(null);
            setShowCreateModal(true);
          }}
        >
          Tạo nhiều
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-700">Nguồn gốc</label>
          <select
            value={sourceType}
            onChange={(e) =>
              setSourceType(e.target.value as SourceType | "ALL")
            }
            className="rounded-md border px-3 py-2"
          >
            <option value="ALL">All</option>
            <option value="PORK">PORK</option>
            <option value="BEEF">BEEF</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-700">Danh mục</label>
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as ProductCategory | "ALL")
            }
            className="rounded-md border px-3 py-2"
          >
            <option value="ALL">All</option>
            <option value="RAW_MATERIAL">RAW_MATERIAL</option>
            <option value="FINISHED_GOOD">FINISHED_GOOD</option>
          </select>
        </div>
        <button className="rounded-md px-3 py-2 text-sm border" onClick={load}>
          Làm mới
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
                SKU
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Tên
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Đơn vị
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Khối lượng TB
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Nguồn gốc
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Danh mục
              </th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">
                Trạng thái
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  Đang tải...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  Không có sản phẩm
                </td>
              </tr>
            ) : (
              items.map((p) => (
                <tr key={p.sku} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-sm font-mono">{p.sku}</td>
                  <td className="px-4 py-2 text-sm">{p.name}</td>
                  <td className="px-4 py-2 text-sm">{p.unit}</td>
                  <td className="px-4 py-2 text-sm">
                    {p.averageWeight.value} {p.averageWeight.unit}
                  </td>
                  <td className="px-4 py-2 text-sm">{p.sourceType}</td>
                  <td className="px-4 py-2 text-sm">{p.category}</td>
                  <td className="px-4 py-2 text-sm">
                    {p.active ? "Active" : "Inactive"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-3xl rounded-lg bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Tạo nhiều sản phẩm</h2>
              <button
                className="rounded-md px-3 py-1 text-sm hover:bg-gray-100"
                onClick={() => setShowCreateModal(false)}
              >
                Đóng
              </button>
            </div>
            <form className="mt-4 space-y-4" onSubmit={handleCreate}>
              <div className="flex items-center gap-3 mb-1">
                <button
                  type="button"
                  className="rounded-md px-3 py-2 text-sm border"
                  onClick={() =>
                    setEntries((prev) => [...prev, { ...emptyEntry }])
                  }
                >
                  Thêm sản phẩm
                </button>
                <button
                  type="button"
                  className="rounded-md px-3 py-2 text-sm border"
                  onClick={() =>
                    setEntries(exampleProducts.map((e) => ({ ...e })))
                  }
                >
                  Điền mẫu ví dụ
                </button>
                <span className="text-sm text-gray-600">
                  Tổng: {entries.length}
                </span>
              </div>

              {entries.map((entry, idx) => (
                <div key={idx} className="rounded-lg border p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Sản phẩm #{idx + 1}
                    </span>
                    <button
                      type="button"
                      className="text-sm text-red-600 hover:underline"
                      onClick={() =>
                        setEntries((prev) => prev.filter((_, i) => i !== idx))
                      }
                    >
                      Xoá
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Tên
                      </label>
                      <input
                        className="mt-1 w-full rounded-md border px-3 py-2"
                        value={entry.name}
                        onChange={(e) =>
                          setEntries((prev) =>
                            prev.map((p, i) =>
                              i === idx ? { ...p, name: e.target.value } : p
                            )
                          )
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Đơn vị
                      </label>
                      <input
                        className="mt-1 w-full rounded-md border px-3 py-2"
                        value={entry.unit}
                        onChange={(e) =>
                          setEntries((prev) =>
                            prev.map((p, i) =>
                              i === idx ? { ...p, unit: e.target.value } : p
                            )
                          )
                        }
                        placeholder="piece, tray, bag"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Mô tả
                      </label>
                      <input
                        className="mt-1 w-full rounded-md border px-3 py-2"
                        value={entry.description}
                        onChange={(e) =>
                          setEntries((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? { ...p, description: e.target.value }
                                : p
                            )
                          )
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Nguồn gốc
                      </label>
                      <select
                        className="mt-1 w-full rounded-md border px-3 py-2"
                        value={entry.sourceType}
                        onChange={(e) =>
                          setEntries((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? {
                                    ...p,
                                    sourceType: e.target.value as SourceType,
                                  }
                                : p
                            )
                          )
                        }
                      >
                        <option value="PORK">PORK</option>
                        <option value="BEEF">BEEF</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Danh mục
                      </label>
                      <select
                        className="mt-1 w-full rounded-md border px-3 py-2"
                        value={entry.category}
                        onChange={(e) =>
                          setEntries((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? {
                                    ...p,
                                    category: e.target.value as ProductCategory,
                                  }
                                : p
                            )
                          )
                        }
                      >
                        <option value="RAW_MATERIAL">RAW_MATERIAL</option>
                        <option value="FINISHED_GOOD">FINISHED_GOOD</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Khối lượng TB (value)
                      </label>
                      <input
                        type="number"
                        step="any"
                        className="mt-1 w-full rounded-md border px-3 py-2"
                        value={entry.averageWeight.value}
                        onChange={(e) =>
                          setEntries((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? {
                                    ...p,
                                    averageWeight: {
                                      ...p.averageWeight,
                                      value: Number(e.target.value),
                                    },
                                  }
                                : p
                            )
                          )
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Đơn vị khối lượng
                      </label>
                      <input
                        className="mt-1 w-full rounded-md border px-3 py-2"
                        value={entry.averageWeight.unit}
                        onChange={(e) =>
                          setEntries((prev) =>
                            prev.map((p, i) =>
                              i === idx
                                ? {
                                    ...p,
                                    averageWeight: {
                                      ...p.averageWeight,
                                      unit: e.target.value,
                                    },
                                  }
                                : p
                            )
                          )
                        }
                        placeholder="kg"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  className="rounded-md px-4 py-2 hover:bg-gray-100"
                  onClick={() => setShowCreateModal(false)}
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-green-600 px-4 py-2 text-white font-semibold"
                  disabled={submitting}
                >
                  {submitting ? "Đang gửi..." : "Gửi"}
                </button>
              </div>
              {submitMsg && (
                <p className="mt-2 text-sm text-gray-700">{submitMsg}</p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
