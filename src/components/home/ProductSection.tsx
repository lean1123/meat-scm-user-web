import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";

function ProductSection() {
  return (
    <section
      className="py-20 flex flex-col items-center justify-center"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(245, 245, 245, 0.8), rgba(245, 245, 245, 0.8)), url('https://cdn2.fptshop.com.vn/unsafe/800x0/background_trong_dong_3_0e8e30c025.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "720px",
      }}
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-center">
        <div
          className="relative flex items-center justify-center mt-32 md:mb-0"
          style={{ minWidth: 0 }}
        >
          <img
            src="/phone-demo.png"
            className="w-[350px] object-cover p-5 rounded-2xl relative z-10 -translate-x-6 shadow-lg"
            style={{ position: "relative", zIndex: 2, left: 0 }}
          />
          <img
            src="/macbook-demo.png"
            className="w-[350px] object-cover p-5 rounded-2xl -translate-y-50 -translate-x-60 shadow-lg"
            style={{
              position: "absolute",
              left: "120px",
              top: "40px",
              zIndex: 3,
              boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center flex flex-col items-center justify-center"
          style={{
            maxWidth: "440px",
            backgroundColor: "rgba(255, 255, 255, 0.4)",
            padding: "20px",
            borderRadius: "20px",
            marginLeft: "0",
          }}
        >
          <img src="/vor-logo-Photoroom.png" width={"200px"} height={"100px"} />
          <ul className="text-base font-mono text-justify mt-4">
            <li>
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-green-700"
              />{" "}
              Người dùng chỉ cần quét mã QR trên tem truy xuất bằng ứng dụng VOR
              Trace hoặc một ứng dụng bất kỳ có hỗ trợ scan QR là có thể tiếp
              cận thông tin sản phẩm chỉ trong 3s.
            </li>
            <br />
            <li>
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-green-700"
              />{" "}
              Mọi thông tin sản phẩm đều được hiển thị đầy đủ theo tiêu chuẩn
              TCVN quốc gia và GS1 toàn cầu như thông tin sản phẩm, mã vùng
              trồng, mã nhà xưởng, hệ sinh thái liên kết, chứng chỉ, chứng nhận
              chất lượng, nhật ký sản xuất và nhật ký giao dịch của sản phẩm,...
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default ProductSection;
