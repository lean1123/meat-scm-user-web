import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";

function ProcessingSection() {
  return (
    <section
      className="py-20 flex flex-col items-center justify-center"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(245, 245, 245, 0.8), rgba(245, 245, 245, 0.4)), url('https://images.pexels.com/photos/7782339/pexels-photo-7782339.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "720px",
      }}
    >
      <div className="">
        <h2 className="font-mono font-bold text-2xl text-green-700 drop-shadow">
          Chúng Tôi Mang Lại Giá Trị Gì ?
        </h2>
      </div>
      <div className="container mx-auto px-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{
            marginRight: "16px",
            maxWidth: "440px",
            backgroundColor: "rgba(255, 255, 255, 0.4)",
            padding: "20px",
            borderRadius: "20px",
          }}
        >
          <img src="/vor-logo-Photoroom.png" width={"200px"} height={"100px"} />
          <ul className="text-base font-mono text-justify">
            <li>
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-green-700"
              />{" "}
              Hệ thống VOR trace đảm bảo tiêu chuẩn TCVN quốc gia và chuẩn GS1
              toàn cầu.
            </li>
            <br />
            <li>
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-green-700"
              />{" "}
              Nhật ký điện tử của iCheck trace dễ dàng sử dụng và đáp ứng tiêu
              chuẩn sản xuất như VietGAP, GlobalGAP.
            </li>
            <br />
            <li>
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-green-700"
              />{" "}
              Toàn bộ quá trình từ sản xuất như thức ăn chăn nuôi, thuốc, dược
              phầm bổ sung, xuất chuồng, vận chuyển, sơ chế, đóng gói đều được
              lưu trữ và minh bạch từ khấu sản xuất tới người tiêu dùng.
            </li>
          </ul>
        </motion.div>
        <div className="flex items-center justify-center">
          <img
            src="https://checkee.vn/wp-content/uploads/sites/22/2023/06/truy-xuat-nguon-goc-thit-heo-4-1024x576.jpg"
            className="w-[700px] object-cover p-5 rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default ProcessingSection;
