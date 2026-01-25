import React from "react";

const AboutPage = () => {
  return (
    <div className="bg-[#fcfaf7] min-h-screen py-10 px-[5%]">
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto mb-6 text-sm text-gray-500">
        <span className="hover:text-red-600 cursor-pointer">Trang chủ</span>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium">Giới thiệu</span>
      </nav>

      {/* Main Content Card */}
      <article className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 md:p-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Giới thiệu</h1>
          <p className="text-red-600 font-bold mb-8 uppercase tracking-wide text-sm">
            CÔNG TY TNHH CƠM NGON SIBA
          </p>

          {/* Featured Image */}
          <div className="mb-10 rounded-xl overflow-hidden shadow-lg">
            <img
              src="/about.jpg"
              alt="Mâm cơm Siba Ngon"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-8 text-gray-700 leading-relaxed text-justify">
            <p>
              <span className="font-bold text-gray-900">Cơm Ngon SIBA</span> là
              thương hiệu chuyên cung cấp các bữa ăn trưa văn phòng chất lượng,
              nhanh chóng và tiện lợi. Chúng tôi ra đời với sứ mệnh mang đến
              những bữa cơm ngon, đầy đủ dinh dưỡng và đảm bảo vệ sinh an toàn
              thực phẩm cho dân công sở, học sinh – sinh viên và các gia đình
              bận rộn.
            </p>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-red-600 text-white w-6 h-6 flex items-center justify-center rounded-full text-xs">
                  1
                </span>
                NHÀ HÀNG CHĂM SÓC SỨC KHỎE
              </h2>
              <p className="italic mb-4 text-gray-600">
                Tự hào là chuỗi hệ thống tự nuôi trồng - bán lẻ tại Việt Nam
              </p>
              <p>
                Theo đuổi triết lý sử dụng nguyên liệu bền vững từ chính nông
                trại, nhằm tạo ra những món ăn tròn vị và giàu giá trị dinh
                dưỡng, mang đậm nét truyền thống. Tại Cơm Ngon Siba, mỗi món ăn
                không chỉ là sự hòa quyện về hương vị mà còn phải đảm bảo tiêu
                chí xanh - sạch, mang đến những giá trị tích cực cho Xã Hội và
                Hạnh Phúc bền vững.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-red-600 text-white w-6 h-6 flex items-center justify-center rounded-full text-xs">
                  2
                </span>
                GẠO ST25 - DẺO MỀM
              </h2>
              <p>
                Được trồng trên những cánh đồng lớn, đáp ứng các tiêu chuẩn khắt
                khe về dư lượng thuốc bảo vệ thực vật, không chứa chất tẩy
                trắng, chất bảo quản và đạt chuẩn để xuất khẩu Nhật Bản.
              </p>
              <p className="mt-4">
                Cơm Ngon Siba cam kết sử dụng{" "}
                <span className="font-bold">Gạo ST25, Japonica</span> từ thương
                hiệu <span className="text-red-600 font-bold">A AN</span>, mang
                đến hạt cơm dẻo mềm và giàu giá trị dinh dưỡng.
              </p>
            </section>

            <section className="pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-red-600 text-white w-6 h-6 flex items-center justify-center rounded-full text-xs">
                  3
                </span>
                THỊT HEO ĂN CHAY - TƯƠI, NÓNG
              </h2>
              <p>
                Sử dụng nguồn thịt heo từ nông trại với quy trình khép kín{" "}
                <span className="font-bold">Feed – Farm – Food</span> của thương
                hiệu <span className="text-red-600 font-bold">BAF</span>. Thịt
                heo ăn chay 100% giàu dinh dưỡng, thịt mềm, nhiều nạc, ít mỡ, da
                mỏng, giúp bữa cơm được đậm đà và tròn vị.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
};

export default AboutPage;
