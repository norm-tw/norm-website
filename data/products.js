// 商品資料。網站不顯示價格（價格會波動），價格、庫存、規格一律以蝦皮頁面為準（更新日 2026-12-25）。
// 下架就把 visible 改成 false。YIND 暫時隱藏：現有照片是支架款，店主確認實物沒有支架，等正確照片再開。fit:"cover" = 照片整張鋪滿圖格（有底色的照片）。
window.NORM_DATA = {
  shopUrl: "https://shopee.tw/norm.tw",
  products: [
    { id: "cocoola", n: 1, feature: true, brand: "Cocoola 靈動系列", name: "磁吸支架手機殼",
      options: "iPhone 18/17 Pro Max、18/17 Pro（皓月白）", points: ["磁吸", "支架", "防摔"],
      shopee: "https://shopee.tw/product/1070041247/47872041855" },
    { id: "alcantara", fit: "cover", n: 1, feature: true, photo: true, brand: "NORM × Alcantara", name: "麂皮觸感手機殼 水泥灰",
      options: "iPhone 18/17 Pro（水泥灰）", points: ["Alcantara 麂皮觸感", "MagSafe 磁吸"],
      shopee: "https://shopee.tw/product/1070041247/42878097166" },
    { id: "melkco", n: 2, feature: true, brand: "Melkco", name: "真皮手機殼",
      options: "iPhone 18/17 Pro（經典黑、精品橘）", points: ["真皮", "MagSafe 磁吸"],
      shopee: "https://shopee.tw/product/1070041247/46354662140" },
    { id: "clear", fit: "cover", n: 2, feature: true, brand: "NORM CLEAR", name: "透明手機殼",
      options: "iPhone 17 Pro（白）、17 Pro Max（黑）", points: ["PC+TPU 材質", "簡約透明款"],
      shopee: "https://shopee.tw/product/1070041247/51000179449" },
    { id: "stand", fit: "cover", n: 2, brand: "NORM", name: "磁吸支架手機殼 磨砂半透",
      options: "iPhone 17 Pro Max（黑、白）", points: ["磁吸", "鏡頭支架", "磨砂半透"],
      shopee: "https://shopee.tw/product/1070041247/27294654397" },
    { id: "exoarmor", n: 3, brand: "ExoArmor", name: "磁吸防摔透明殼",
      options: "iPhone 17 / 17 Pro / 17 Pro Max（橘、黑、灰，部分機型）", points: ["磁吸", "四角加厚"],
      shopee: "https://shopee.tw/product/1070041247/52654404495" },
    { id: "yind", n: 1, brand: "DUX DUCIS YIND", name: "Galaxy S26 Ultra 磨砂磁吸防摔手機殼",
      options: "Galaxy S26 Ultra（黑）", points: ["磨砂", "磁吸", "防摔"],
      shopee: "https://shopee.tw/product/1070041247/42179151916" },
    { id: "dux", n: 2, brand: "DUX DUCIS", name: "Clin Mag 磁吸防摔殼 S26 Ultra",
      options: "Galaxy S26 Ultra", points: ["磁吸", "防摔", "支援 MagSafe"],
      shopee: "https://shopee.tw/product/1070041247/47708311064" },
    { id: "glass", n: 1, brand: "Samsung 配件", name: "S26 系列 鋼化玻璃保護貼 秒貼盒",
      options: "S26、S26+、S26 Ultra", points: ["鋼化玻璃", "秒貼盒"],
      shopee: "https://shopee.tw/product/1070041247/54357905309" }
  ]
};
// 圖片放在 assets/p/<id>_1.jpg、_2.jpg…（每款最多 4 張，第 1 張是主圖）
