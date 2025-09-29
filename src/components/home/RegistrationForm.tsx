import React, { useState } from "react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  company: string;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    company: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // TODO: gọi API hoặc xử lý gửi form
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full">
      <h3 className="text-2xl font-bold text-center text-green-600 drop-shadow mb-8">
        Nhận tư vấn dịch vụ Truy xuất nguồn gốc VOR
      </h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Họ tên"
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-700"
          required
        />

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Số điện thoại"
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-700"
          required
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Email"
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-700"
          required
        />

        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleInputChange}
          placeholder="Tên doanh nghiệp"
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-700"
          required
        />

        <button
          type="submit"
          className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-md transition-colors duration-300 text-base"
        >
          ĐĂNG KÝ NGAY
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
