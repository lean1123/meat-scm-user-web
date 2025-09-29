import React from "react";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ value, onChange, onSubmit }) => (
  <div
    className="flex-1 max-w-md mx-8"
    style={{ flex: "1", maxWidth: "28rem", margin: "0 32px" }}
  >
    <form onSubmit={onSubmit} className="relative">
      <input
        type="text"
        placeholder="Tìm kiếm sản phẩm..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 bg-white border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-400"
        style={{
          width: "100%",
          padding: "8px 16px 8px 40px",
          color: "#374151",
          backgroundColor: "#fff",
          border: "1px solid #34d399",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      />
      <div
        className="absolute inset-y-0 left-0 flex items-center pl-3"
        style={{
          position: "absolute",
          top: "0",
          bottom: "0",
          left: "0",
          display: "flex",
          alignItems: "center",
          paddingLeft: "12px",
        }}
      >
        <svg
          className="w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          style={{ width: "20px", height: "20px", color: "#9ca3af" }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
    </form>
  </div>
);

export default SearchBox;
