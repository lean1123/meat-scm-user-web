// src/components/trace/TracePage.tsx
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { traceAsset } from "../api/traceApi";
import AssetHeader from "../components/traceability/AssetHeader";
import HistoryTimeline from "../components/traceability/HistoryTimeline";

interface Quantity {
  unit: string;
  value: number;
}

interface HistoryEvent {
  type: string;
  actorMSP: string;
  timestamp: string;
  txID: string;
  details: any;
}

interface TraceData {
  assetID: string;
  productName: string;
  status: string;
  originalQuantity: Quantity;
  currentQuantity: Quantity;
  fullHistory: HistoryEvent[];
}

const TracePage: React.FC = () => {
  const location = useLocation();
  const qrData = (location.state as any)?.unitId;
  const [assetData, setAssetData] = React.useState<TraceData | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  useEffect(() => {
    const fetchAssetData = async (unitId: string) => {
      try {
        const res = await traceAsset(unitId);
        setAssetData(res.data);
      } catch (error) {
        console.error("Error fetching asset data:", error);
        setError("Failed to fetch asset data.");
        return;
      }
    };

    if (qrData) {
      fetchAssetData(qrData);
    }
  }, [qrData]);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {error && <div className="text-red-500">{error}</div>}
      {assetData && (
        <>
          <AssetHeader
            assetID={assetData.assetID}
            productName={assetData.productName}
            status={assetData.status}
            originalQuantity={assetData.originalQuantity}
            currentQuantity={assetData.currentQuantity}
          />
          <HistoryTimeline events={assetData.fullHistory} />
        </>
      )}
    </div>
  );
};

export default TracePage;
