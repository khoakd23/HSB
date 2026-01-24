import React, { useState } from "react";

const StoreSystem = () => {
  const allStores = [
    {
      id: 1,
      city: "TP.HCM",
      name: "Chi nhánh Thủ Đức, TP.HCM",
      address: "62 Song Hành, Thảo Điền, Thủ Đức, TP.Hồ Chí Minh",
      phone: "0961796700",
    },
    {
      id: 2,
      city: "TP.HCM",
      name: "Chi nhánh Thủ Đức, TP.HCM",
      address: "05 An Phú, Thủ Đức, TP.Hồ Chí Minh",
      phone: "0961704441",
    },
    {
      id: 3,
      city: "TP.HCM",
      name: "Chi nhánh Bình Thạnh, TP.HCM",
      address: "7b Đ. Hoàng Hoa Thám, Phường 7, Bình Thạnh, TP.HCM",
      phone: "1800 6263",
    },
    {
      id: 4,
      city: "TP.HCM",
      name: "Chi nhánh Thủ Đức, TP.HCM",
      address: "403 Đ. Nguyễn Duy Trinh, Phường Bình Trưng Tây, Thủ Đức",
      phone: "0987111721",
    },
    {
      id: 5,
      city: "TP.HCM",
      name: "Chi nhánh Đặng Văn Bi, TP.HCM",
      address: "106 Đặng Văn Bi, Khu phố 2, P. Bình Thọ, TP.Thủ Đức",
      phone: "0867117191",
    },
    {
      id: 6,
      city: "TP.HCM",
      name: "Chi nhánh Cộng Hòa, TP.HCM",
      address: "99D Cộng Hoà, P.4, Q. Tân Bình, TP.Hồ Chí Minh",
      phone: "0866303933",
    },
    {
      id: 7,
      city: "TP.HCM",
      name: "Chi nhánh Nguyễn Văn Trỗi",
      address: "86 Nguyễn Văn Trỗi, Quận Phú Nhuận, TP. HCM",
      phone: "0965747440",
    },
    {
      id: 8,
      city: "TP.HCM",
      name: "Chi nhánh Lê Thị Hồng Gấm",
      address: "51 Lê Thị Hồng Gấm, p.Bến Thành, TP.HCM",
      phone: "0963729321",
    },
    {
      id: 9,
      city: "TP.HCM",
      name: "Chi nhánh Bason",
      address: "20 Nguyễn Thiện Thành, phường An Khánh, TP. Hồ Chí Minh",
      phone: "0969 888 405",
    },
    {
      id: 10,
      city: "Hà Nội",
      name: "Chi nhánh Symphony, Hà Nội",
      address: "Vinhomes Symphony, Phường Phúc Lợi, Long Biên, Hà Nội",
      phone: "0868564007",
    },
    {
      id: 11,
      city: "Hà Nội",
      name: "Chi nhánh Trần Nguyên Đán, Hà Nội",
      address: "13 P. Trần Nguyên Đán, Định Công, Hoàng Mai, Hà Nội",
      phone: "0869583002",
    },
    {
      id: 12,
      city: "Hà Nội",
      name: "Chi nhánh Trần Huy Liệu, HN",
      address: "108 D1, Đường Trần Huy Liệu, Giảng Võ, Ba Đình, Hà Nội",
      phone: "0974071069",
    },
    {
      id: 13,
      city: "Hà Nội",
      name: "Chi nhánh Yên Hòa, HN",
      address: "Chung cư Cảnh sát 113, Yên Hòa, Cầu Giấy, Hà Nội",
      phone: "0964310769",
    },
    {
      id: 14,
      city: "Hà Nội",
      name: "Chi nhánh Dịch Vọng Hậu, HN",
      address: "Số 18, ngõ 66, phố Dịch Vọng Hậu, Cầu Giấy, Hà Nội",
      phone: "0987078320",
    },
    {
      id: 15,
      city: "Hà Nội",
      name: "Chi nhánh Ngô Quyền, Hà Nội",
      address: "46 Phố Ngô Quyền, Phường Cửa Nam, Hà Nội",
      phone: "0983019687",
    },
    {
      id: 16,
      city: "Hà Nội",
      name: "Chi nhánh Đông Tác, Hà Nội",
      address: "104 Đông Tác, Phường Kim Liên, Hà Nội",
      phone: "0976508082",
    },
    {
      id: 17,
      city: "Hà Nội",
      name: "Chi nhánh Láng Hạ, Hà Nội",
      address: "14 ngõ 59 Phố Láng Hạ, Đống Đa, Hà Nội",
      phone: "0981 920 247",
    },
    {
      id: 18,
      city: "Hà Nội",
      name: "Chi nhánh Cát Linh, Hà Nội",
      address: "Số 03, Phố Cát Linh, P. Ô Chợ Dừa, Hà Nội",
      phone: "0981 923 824",
    },
    {
      id: 19,
      city: "Nghệ An",
      name: "Chi nhánh Thành Vinh, Nghệ An",
      address: "Lô DO-04 Đại lộ Lê Nin, P. Vinh Phú, TP. Vinh",
      phone: "098 192 4873",
    },
    {
      id: 20,
      city: "Nghệ An",
      name: "Chi nhánh Lý Thường Kiệt, TP. Vinh",
      address: "104B Lý Thường Kiệt, TP Vinh, Nghệ An",
      phone: "0976508082",
    },
    {
      id: 21,
      city: "Nghệ An",
      name: "Chi nhánh Nguyễn Hữu Cảnh",
      address: "LK05 Nguyễn Đức Cảnh, phường Hưng Bình, TP Vinh",
      phone: "0973 083 620",
    },
  ];

  const [selectedCity, setSelectedCity] = useState("Tất cả");
  const [activeStore, setActiveStore] = useState(allStores[0]);

  // Logic lọc cửa hàng
  const filteredStores =
    selectedCity === "Tất cả"
      ? allStores
      : allStores.filter((store) => store.city === selectedCity);

  // Xử lý khi thay đổi tỉnh thành: Cập nhật City và reset bản đồ về cửa hàng đầu tiên của City đó
  const handleCityChange = (city) => {
    setSelectedCity(city);
    const newFiltered =
      city === "Tất cả" ? allStores : allStores.filter((s) => s.city === city);
    if (newFiltered.length > 0) {
      setActiveStore(newFiltered[0]);
    }
  };

  const getMapUrl = (address) => {
    // Sửa lỗi cú pháp template string
    return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <div className="bg-[#fcfaf7] min-h-screen py-10 px-[5%]">
      <h1 className="text-3xl font-black text-center text-gray-900 mb-10 uppercase tracking-tight">
        Hệ Thống Cửa Hàng
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[700px]">
          <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-4">
            Tìm cửa hàng
          </h2>

          <div className="mb-6">
            <label className="text-[11px] font-bold text-gray-400 uppercase block mb-2">
              Chọn tỉnh thành
            </label>
            <select
              className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-bold text-gray-700 outline-none focus:border-red-500 transition-all cursor-pointer"
              value={selectedCity}
              onChange={(e) => handleCityChange(e.target.value)}
            >
              <option value="Tất cả">Tất cả tỉnh thành</option>
              <option value="TP.HCM">TP. Hồ Chí Minh</option>
              <option value="Hà Nội">Hà Nội</option>
              <option value="Nghệ An">Nghệ An</option>
            </select>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            <p className="text-[13px] text-gray-400 mb-2 font-medium">
              Tìm thấy{" "}
              <span className="text-red-600 font-bold">
                {filteredStores.length}
              </span>{" "}
              cửa hàng
            </p>

            {filteredStores.map((store) => (
              <div
                key={store.id}
                onClick={() => setActiveStore(store)}
                className={`p-4 rounded-xl border transition-all cursor-pointer group relative overflow-hidden ${
                  activeStore?.id === store.id
                    ? "border-red-500 bg-red-50/50 shadow-md"
                    : "border-gray-50 hover:border-red-200 hover:bg-red-50/20"
                }`}
              >
                <div
                  className={`absolute left-0 top-0 h-full w-1 bg-red-600 transition-opacity ${activeStore?.id === store.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                ></div>
                <h3
                  className={`font-bold mb-2 leading-tight transition-colors ${activeStore?.id === store.id ? "text-red-600" : "text-gray-900 group-hover:text-red-600"}`}
                >
                  {store.name}
                </h3>
                <div className="space-y-2">
                  <p className="text-[13px] text-gray-500 flex gap-3 leading-relaxed">
                    <i className="fas fa-map-marker-alt text-red-500 mt-1 flex-shrink-0"></i>
                    {store.address}
                  </p>
                  <p className="text-[13px] font-bold text-gray-700 flex gap-3">
                    <i className="fas fa-phone-alt text-red-500 mt-0.5 flex-shrink-0"></i>
                    {store.phone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden h-[700px] sticky top-10">
          <div className="bg-white p-4 border-b flex justify-between items-center">
            <span className="text-sm font-bold text-gray-700 uppercase tracking-wider">
              Vị trí: {activeStore?.name}
            </span>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(activeStore?.address || "")}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1"
            >
              <i className="fas fa-directions"></i> Chỉ đường ngay
            </a>
          </div>
          {activeStore && (
            <iframe
              key={activeStore.id}
              src={getMapUrl(activeStore.address)}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title={activeStore.name}
            ></iframe>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreSystem;
