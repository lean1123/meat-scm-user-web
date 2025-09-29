import React from "react";
import { formatDate } from "../../utils/dateTimeFormat";

interface HistoryItemProps {
  type: string;
  actorMSP: string;
  timestamp: string;
  txID: string;
  details: any;
}

const HistoryItem: React.FC<HistoryItemProps> = ({
  type,
  actorMSP,
  timestamp,
  txID,
  details,
}) => {
  return (
    <div className="relative pl-6 pb-6">
      <span className="absolute left-0 top-2 w-3 h-3 bg-green-500 rounded-full"></span>
      <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
        <h3 className="font-semibold text-gray-800">{type}</h3>
        <p className="text-xs text-gray-500 mb-2">
          {formatDate(timestamp)} | {actorMSP}
        </p>
        <div className="text-sm text-gray-700 space-y-1">
          {typeof details === "string" ? (
            <p>{details}</p>
          ) : (
            Object.entries(details).map(([key, value]) => (
              <p key={key}>
                <span className="font-medium">{key}:</span>{" "}
                {typeof value === "object"
                  ? JSON.stringify(value)
                  : String(value)}
              </p>
            ))
          )}
        </div>
        <p className="text-xs text-gray-400 mt-2">
          TxID: {txID.slice(0, 10)}...
        </p>
      </div>
    </div>
  );
};

export default HistoryItem;
