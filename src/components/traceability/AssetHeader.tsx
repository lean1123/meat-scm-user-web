import React from "react";

interface Quantity {
  unit: string;
  value: number;
}

interface Props {
  assetID: string;
  productName: string;
  status: string;
  originalQuantity: Quantity;
  currentQuantity: Quantity;
}

const AssetHeader: React.FC<Props> = ({
  assetID,
  productName,
  status,
  originalQuantity,
  currentQuantity,
}) => {
  return (
    <div className="bg-white shadow rounded-2xl p-6 mb-6">
      <h1 className="text-xl font-bold text-gray-800">{productName}</h1>
      <p className="text-sm text-gray-500">Mã tài sản: {assetID}</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <p className="text-gray-600">Trạng thái</p>
          <p
            className={`font-semibold ${
              status === "SOLD" ? "text-red-500" : "text-green-600"
            }`}
          >
            {status}
          </p>
        </div>
        <div>
          <p className="text-gray-600">Số lượng gốc</p>
          <p className="font-semibold">
            {originalQuantity.value} {originalQuantity.unit}
          </p>
        </div>
        <div>
          <p className="text-gray-600">Số lượng hiện tại</p>
          <p className="font-semibold">
            {currentQuantity.value} {currentQuantity.unit}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AssetHeader;
