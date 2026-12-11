export const categories = [
  { id: "all", name: "Tất cả sản phẩm" },
  { id: "furniture", name: "Nội thất" },
  { id: "lighting", name: "Đèn & chiếu sáng" },
  { id: "ceramics", name: "Gốm & trang trí" },
  { id: "textiles", name: "Vải vóc" },
];

export const products = [
  {
    id: 1,
    name: "Đèn bàn Mây",
    category: "lighting",
    categoryName: "Đèn & chiếu sáng",
    price: 890000,
    originalPrice: 1090000,
    badge: "Bán chạy",
    image:
      "/images/product-1.jpg",
    tone: "sand",
    description:
      "Ánh sáng dịu dàng cho những tối đọc sách, nhâm nhi tách trà hay đơn giản là chậm lại một chút.",
    materials: "Chụp đèn vải linen, chân đèn gỗ tự nhiên",
    dimensions: "Cao 38 cm · Đường kính chụp 24 cm",
  },
  {
    id: 2,
    name: "Bình gốm Sương",
    category: "ceramics",
    categoryName: "Gốm & trang trí",
    price: 520000,
    originalPrice: null,
    badge: "Thủ công",
    image:
      "/images/product-15.jpg",
    tone: "clay",
    description:
      "Dáng bình mềm mại, mỗi chiếc được tạo hình và tráng men thủ công nên có một sắc độ rất riêng.",
    materials: "Gốm nung thủ công, men màu tự nhiên",
    dimensions: "Cao 19 cm · Đường kính 13 cm",
  },
  {
    id: 3,
    name: "Ghế thư giãn Nếp",
    category: "furniture",
    categoryName: "Nội thất",
    price: 4250000,
    originalPrice: null,
    badge: "Mới về",
    image:
      "/images/product-9.jpg",
    tone: "olive",
    description:
      "Một chỗ ngồi vừa vặn cho góc đọc sách, với đường nét gọn gàng và cảm giác thoải mái để ngồi lâu.",
    materials: "Khung gỗ sồi, đệm vải bố dệt",
    dimensions: "Rộng 68 cm · Sâu 74 cm · Cao 78 cm",
  },
  {
    id: 4,
    name: "Khay gỗ Mộc",
    category: "ceramics",
    categoryName: "Gốm & trang trí",
    price: 390000,
    originalPrice: 450000,
    badge: null,
    image:
      "/images/product-4.jpg",
    tone: "wood",
    description:
      "Chiếc khay nhỏ giúp gom những món đồ yêu thích về cùng một góc, từ bàn trà đến bàn đầu giường.",
    materials: "Gỗ tự nhiên hoàn thiện bằng dầu thực vật",
    dimensions: "Dài 28 cm · Rộng 18 cm · Cao 3 cm",
  },
  {
    id: 5,
    name: "Bàn cạnh Hạ",
    category: "furniture",
    categoryName: "Nội thất",
    price: 2150000,
    originalPrice: null,
    badge: null,
    image:
      "/images/product-5.jpg",
    tone: "sand",
    description:
      "Mặt bàn vừa đủ cho một cuốn sách và tách trà, để cạnh sofa hay bên chiếc giường thân quen.",
    materials: "Gỗ cao su tự nhiên, phủ sơn gốc nước",
    dimensions: "Đường kính 42 cm · Cao 48 cm",
  },
  {
    id: 6,
    name: "Đèn thả Nắng",
    category: "lighting",
    categoryName: "Đèn & chiếu sáng",
    price: 1890000,
    originalPrice: null,
    badge: "Được yêu thích",
    image:
      "/images/product-6.jpg",
    tone: "clay",
    description:
      "Ánh đèn ấm lan tỏa nhẹ nhàng, phù hợp với bàn ăn nhỏ hay góc phòng cần thêm một chút dịu êm.",
    materials: "Chụp mây đan thủ công, dây đèn bọc vải",
    dimensions: "Đường kính 35 cm · Dây thả 120 cm",
  },
  {
    id: 7,
    name: "Gối linen An",
    category: "textiles",
    categoryName: "Vải vóc",
    price: 460000,
    originalPrice: null,
    badge: null,
    image:
      "/images/hero-1.jpg",
    tone: "olive",
    description:
      "Lớp vải linen mát tay, màu sắc trầm dịu và dáng gối mềm khiến chiếc sofa thêm lời mời nghỉ ngơi.",
    materials: "Vỏ linen 100%, ruột bông sợi đàn hồi",
    dimensions: "40 × 40 cm · Vỏ gối có khóa kéo",
  },
  {
    id: 8,
    name: "Bình hoa Đất",
    category: "ceramics",
    categoryName: "Gốm & trang trí",
    price: 680000,
    originalPrice: 790000,
    badge: "Thủ công",
    image:
      "/images/product-8.jpg",
    tone: "wood",
    description:
      "Sắc men đất ấm áp và dáng bình mộc mạc, đẹp cả khi có hoa lẫn khi đứng một mình.",
    materials: "Gốm nung, men đất hoàn thiện thủ công",
    dimensions: "Cao 23 cm · Đường kính 15 cm",
  },
  {
    id: 9,
    name: "Ghế bành Làng",
    category: "furniture",
    categoryName: "Nội thất",
    price: 6800000,
    originalPrice: null,
    badge: "Mới về",
    image:
      "/images/product-9.jpg",
    tone: "sand",
    description:
      "Ghế bành rộng rãi với đường nét dịu, dành cho những buổi đọc sách hoặc ngồi trò chuyện lâu.",
    materials: "Khung gỗ óc chó, vải bố linen",
    dimensions: "Rộng 82 cm · Sâu 88 cm · Cao 72 cm",
  },
  {
    id: 10,
    name: "Tủ kệ Hương",
    category: "furniture",
    categoryName: "Nội thất",
    price: 5200000,
    originalPrice: 5700000,
    badge: null,
    image:
      "/images/product-10.jpg",
    tone: "wood",
    description:
      "Kệ mở vừa để sách vừa trưng bày đồ lưu niệm, giữ nét gọn gàng mà vẫn có điểm nhấn.",
    materials: "Gỗ sồi đã xử lý, chân kim loại sơn đen",
    dimensions: "Rộng 120 cm · Sâu 35 cm · Cao 180 cm",
  },
  {
    id: 11,
    name: "Bàn cafe Tròn",
    category: "furniture",
    categoryName: "Nội thất",
    price: 2950000,
    originalPrice: null,
    badge: null,
    image:
      "/images/product-11.jpg",
    tone: "clay",
    description:
      "Mặt bàn tròn mềm mại, tạo cảm giác gần gũi cho góc thư giãn nhỏ trong căn phòng.",
    materials: "Gỗ tự nhiên và veneer gỗ",
    dimensions: "Đường kính 70 cm · Cao 42 cm",
  },
  {
    id: 12,
    name: "Đèn sàn Chiều",
    category: "lighting",
    categoryName: "Đèn & chiếu sáng",
    price: 2450000,
    originalPrice: null,
    badge: "Bán chạy",
    image:
      "/images/product-12.jpg",
    tone: "olive",
    description:
      "Đèn sàn cao vươn nhẹ góc sofa, tạo vùng ánh sáng ấm áp để đọc sách vào buổi tối.",
    materials: "Thân thép sơn tĩnh điện, chụp vải",
    dimensions: "Cao 155 cm · Đường kính chụp 32 cm",
  },
  {
    id: 13,
    name: "Đèn treo Mây",
    category: "lighting",
    categoryName: "Đèn & chiếu sáng",
    price: 1320000,
    originalPrice: null,
    badge: "Thủ công",
    image:
      "/images/product-6.jpg",
    tone: "sand",
    description:
      "Chất liệu mây đan tạo hoa văn bóng dịu, là điểm nhấn nhẹ nhàng cho khu vực bàn ăn.",
    materials: "Mây tự nhiên và khung thép",
    dimensions: "Đường kính 38 cm · Cao 30 cm",
  },
  {
    id: 14,
    name: "Đèn ngủ Lụa",
    category: "lighting",
    categoryName: "Đèn & chiếu sáng",
    price: 760000,
    originalPrice: 890000,
    badge: null,
    image:
      "/images/product-14.jpg",
    tone: "clay",
    description:
      "Ánh sáng nhỏ vừa đủ làm dịu góc đầu giường mà không làm mất đi cảm giác yên tĩnh.",
    materials: "Chân gốm, chụp vải linen",
    dimensions: "Cao 32 cm · Đường kính chụp 22 cm",
  },
  {
    id: 15,
    name: "Chén đôi Lá",
    category: "ceramics",
    categoryName: "Gốm & trang trí",
    price: 310000,
    originalPrice: null,
    badge: "Thủ công",
    image:
      "/images/product-15.jpg",
    tone: "olive",
    description:
      "Bộ chén men xanh dịu, thích hợp cho trà chiều hay dùng hằng ngày trên bàn ăn.",
    materials: "Gốm nung nhiệt cao, men thực phẩm",
    dimensions: "Đường kính 9 cm · Cao 7 cm",
  },
  {
    id: 16,
    name: "Tượng gốm Viên",
    category: "ceramics",
    categoryName: "Gốm & trang trí",
    price: 740000,
    originalPrice: null,
    badge: null,
    image:
      "/images/product-16.jpg",
    tone: "wood",
    description:
      "Tác phẩm trang trí dạng tròn trịa, tạo điểm nhấn trầm ấm trên kệ hoặc bàn console.",
    materials: "Gốm tạo hình thủ công",
    dimensions: "Cao 16 cm · Rộng 12 cm",
  },
  {
    id: 17,
    name: "Lọ hoa Ong",
    category: "ceramics",
    categoryName: "Gốm & trang trí",
    price: 590000,
    originalPrice: null,
    badge: "Mới về",
    image:
      "/images/product-3.jpg",
    tone: "sand",
    description:
      "Hình dáng nhỏ xinh cho cành lá đơn giản hoặc những bông hoa rừng.",
    materials: "Gốm men mờ",
    dimensions: "Cao 21 cm · Đường kính 8 cm",
  },
  {
    id: 18,
    name: "Thảm dệt Rêu",
    category: "textiles",
    categoryName: "Vải vóc",
    price: 2150000,
    originalPrice: null,
    badge: "Thủ công",
    image:
      "/images/product-7.jpg",
    tone: "olive",
    description:
      "Thảm dệt mềm chân, mang gam màu cỏ khô tạo cảm giác thư thái cho phòng khách.",
    materials: "Len pha cotton, mặt thảm dệt",
    dimensions: "140 × 200 cm",
  },
  {
    id: 19,
    name: "Chăn linen Gió",
    category: "textiles",
    categoryName: "Vải vóc",
    price: 980000,
    originalPrice: 1150000,
    badge: null,
    image:
      "/images/product-5.jpg",
    tone: "sand",
    description:
      "Chăn nhẹ, dễ dàng drape qua ghế sofa hoặc dùng làm lớp phủ mềm cho giường.",
    materials: "Linen và cotton",
    dimensions: "150 × 220 cm",
  },
  {
    id: 20,
    name: "Gối vải Kẻ",
    category: "textiles",
    categoryName: "Vải vóc",
    price: 520000,
    originalPrice: null,
    badge: null,
    image:
      "/images/product-4.jpg",
    tone: "wood",
    description:
      "Họa tiết kẻ tinh tế tạo nhịp cho sofa, kết hợp đẹp với các tone gỗ và gốm.",
    materials: "Vải cotton dệt, ruột bông",
    dimensions: "45 × 45 cm",
  },
];

export function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}
