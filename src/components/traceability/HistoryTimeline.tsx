import React from "react";
import HistoryItem from "./HistoryItem";

interface HistoryEvent {
  type: string;
  actorMSP: string;
  timestamp: string;
  txID: string;
  details: any;
}

interface Props {
  events: HistoryEvent[];
}

const HistoryTimeline: React.FC<Props> = ({ events }) => {
  return (
    <div className="bg-white shadow rounded-2xl p-6">
      <h2 className="text-lg font-bold text-gray-800 mb-4">
        Lịch sử giao dịch
      </h2>
      <div className="border-l border-gray-300">
        {events.map((event, idx) => (
          <HistoryItem key={idx} {...event} />
        ))}
      </div>
    </div>
  );
};

export default HistoryTimeline;
