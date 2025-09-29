import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => (
  <footer
    className="w-full bg-gray-100 border-t border-gray-200 flex flex-col"
    style={{ padding: "16px" }}
  >
    <div
      className="mx-auto py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-left"
      style={{ padding: "16px" }}
    >
      <div className="col-span-2 flex flex-col justify-center">
        <img src="/vor-logo-Photoroom.png" className="w-52 h-28" />
        <p className="text-green-700 text-base font-bold mt-2 drop-shadow">
          Hệ thống truy xuất nguồn gốc thịt sạch - An toàn thực phẩm, minh bạch
          chuỗi cung ứng.
        </p>
      </div>

      <div className="col-span-1 font-mono">
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">
          Thông Tin VOR
        </h3>
        <ul className="space-y-2 text-gray-600 text-base">
          <li>Địa chỉ: 123, Quận 1, TP.HCM</li>
          <li>Điện thoại: (0123) 456 789</li>
          <li>Email: support@vor.vn</li>
        </ul>
      </div>

      <div className="col-span-1 font-mono">
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">
          Chính sách của chúng tôi
        </h3>
        <ul className="space-y-2 text-gray-600 text-base">
          <li>
            <Link to="/privacy" className="hover:text-green-700">
              Chính sách bảo mật
            </Link>
          </li>
          <li>
            <Link to="/terms" className="hover:text-green-700">
              Điều khoản sử dụng
            </Link>
          </li>
          <li>
            <Link to="/refund" className="hover:text-green-700">
              Chính sách hoàn tiền
            </Link>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-gray-200 text-center text-sm font-mono text-gray-500 flex items-center justify-center pt-4">
      &copy; {new Date().getFullYear()} Viet Nam Origin Resource. All rights
      reserved.
    </div>
  </footer>
);

export default Footer;
