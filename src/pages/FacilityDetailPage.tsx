import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  fetchFacilityById,
  clearSelected,
} from "../features/facilities/facilitiesSlice";

const FacilityDetailPage: React.FC = () => {
  const { facilityID } = useParams<{ facilityID: string }>();
  const dispatch = useAppDispatch();
  const { selected, loading, error } = useAppSelector((s) => s.facilities);

  useEffect(() => {
    if (facilityID) {
      dispatch(fetchFacilityById(facilityID));
    }
    return () => {
      dispatch(clearSelected());
    };
  }, [facilityID, dispatch]);

  if (loading) return <div className="text-sm text-gray-600">Đang tải...</div>;
  if (error) return <div className="text-sm text-red-600">{error}</div>;
  if (!selected)
    return <div className="text-sm text-gray-600">Không tìm thấy cơ sở</div>;

  return (
    <div className="rounded-lg bg-white p-6 shadow space-y-4">
      <h2 className="text-lg font-semibold">Chi tiết cơ sở</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="text-xs text-gray-500">Mã cơ sở</div>
          <div className="font-mono">{selected.facilityID}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Tên</div>
          <div>{selected.name}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Loại</div>
          <div>{selected.type}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Trạng thái</div>
          <div>{selected.status}</div>
        </div>
        <div className="md:col-span-2">
          <div className="text-xs text-gray-500">Địa chỉ</div>
          <div>{selected.address.fullText}</div>
          <div className="text-xs text-gray-500 mt-1">Toạ độ</div>
          <div>
            lat: {selected.address.latitude}, lng: {selected.address.longitude}
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Tạo lúc</div>
          <div>{selected.createdAt}</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Cập nhật lúc</div>
          <div>{selected.updatedAt}</div>
        </div>
      </div>
    </div>
  );
};

export default FacilityDetailPage;
