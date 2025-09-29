import { Scanner } from "@yudiel/react-qr-scanner";
import React, { useState } from "react";
import Modal from "../components/common/Modal.tsx";
import { useNavigate } from "react-router-dom";

const QRScannerPage: React.FC = () => {
  const [result, setResult] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleScan = (data: string | null) => {
    if (data) {
      navigate("/traceability", { state: { unitId: data } });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl font-bold mb-6">Quét mã QR</h2>
      <Scanner
        onScan={(result) => {
          if (result) {
            setResult(result[0]?.rawValue || "");
            handleScan(result[0]?.rawValue || null);
          }
        }}
        constraints={{ facingMode: "environment" }}
        styles={{ container: { width: "320px", height: "320px" } }}
      />
      {/* <Modal open={open} onClose={() => setOpen(false)}>
        <div className="p-4">
          <h3 className="text-lg font-bold mb-2">Kết quả quét QR:</h3>
          <p>{result}</p>
        </div>
      </Modal> */}
    </div>
  );
};

export default QRScannerPage;
