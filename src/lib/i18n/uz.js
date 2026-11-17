const uz = {
  brand: "MedPoint",
  tagline: "Onlayn dorixona",
  nav: { home: "Bosh sahifa", catalog: "Katalog", favorites: "Sevimlilar", cart: "Savat", orders: "Buyurtmalar", profile: "Profil", admin: "Admin panel", login: "Kirish", register: "Ro'yxatdan o'tish", logout: "Chiqish" },
  common: {
    search: "Dori qidirish...", searchBtn: "Qidirish", loading: "Yuklanmoqda...", error: "Xatolik yuz berdi", retry: "Qayta urinish",
    save: "Saqlash", cancel: "Bekor qilish", delete: "O'chirish", edit: "Tahrirlash", create: "Qo'shish", close: "Yopish",
    confirmDelete: "Rostdan ham o'chirmoqchimisiz?", back: "Orqaga", all: "Barchasi", empty: "Hech narsa topilmadi",
    prev: "Oldingi", next: "Keyingi", page: "Sahifa", actions: "Amallar", yes: "Ha", no: "Yo'q", networkError: "Server bilan aloqa yo'q. Backend ishga tushganini tekshiring.",
    saved: "Saqlandi", total: "Jami",
  },
  home: {
    heroTitle: "Kerakli dorilar — bir necha bosishda",
    heroText: "Sifatli dori vositalari, qulay narxlar va tez yetkazib berish. Retsept talab qilinmaydigan dorilarni hoziroq buyurtma qiling.",
    shopNow: "Xarid qilish", popular: "Ommabop dorilar", newArrivals: "Yangi dorilar", categories: "Kategoriyalar", seeAll: "Barchasini ko'rish",
    features: { fast: "Tez yetkazish", fastText: "Toshkent bo'ylab 24 soat ichida", quality: "Sifat kafolati", qualityText: "Faqat sertifikatlangan dorilar", support: "Farmatsevt maslahati", supportText: "Savollaringizga javob beramiz" },
  },
  med: {
    price: "Narxi", producer: "Ishlab chiqaruvchi", stock: "Omborda", pcs: "dona", expiry: "Yaroqlilik muddati", category: "Kategoriya",
    description: "Tavsif", addToCart: "Savatga", inCart: "Savatda", outOfStock: "Tugagan", inactive: "Sotuvda yo'q", prescription: "Retsept bilan", noPrescription: "Retseptsiz",
    addFavorite: "Sevimlilarga qo'shish", removeFavorite: "Sevimlilardan olib tashlash", notFound: "Dori topilmadi", related: "O'xshash dorilar",
    status: { 0: "Nofaol", 1: "Faol", 2: "Tugagan" },
  },
  catalog: { title: "Katalog", allMeds: "Barcha dorilar", results: "natija", searchFor: "Qidiruv natijalari", filter: "Kategoriyalar" },
  cart: {
    title: "Savat", empty: "Savatingiz bo'sh", emptyText: "Katalogdan kerakli dorilarni tanlang", goCatalog: "Katalogga o'tish",
    summary: "Buyurtma", items: "Mahsulotlar", delivery: "Yetkazib berish", free: "Bepul", checkout: "Buyurtma berish", remove: "Olib tashlash",
    added: "Savatga qo'shildi", loginRequired: "Savatdan foydalanish uchun tizimga kiring",
  },
  checkout: {
    title: "Buyurtmani rasmiylashtirish", address: "Yetkazish manzili", payment: "To'lov usuli", card: "Bank kartasi", cash: "Naqd pul", click: "Click", payme: "Payme",
    place: "Tasdiqlash va to'lash", success: "Buyurtma qabul qilindi!", successText: "Buyurtmangiz raqami", viewOrders: "Buyurtmalarim",
  },
  favorites: { title: "Sevimlilar", empty: "Sevimlilar ro'yxati bo'sh", emptyText: "Yoqqan dorilarni yurakcha bilan belgilang" },
  orders: {
    title: "Buyurtmalarim", empty: "Hali buyurtma yo'q", order: "Buyurtma", date: "Sana", status: "Holat", total: "Jami", items: "Mahsulotlar",
    active: "Faol", canceled: "Bekor qilingan", cancel: "Bekor qilish", confirmCancel: "Buyurtmani bekor qilasizmi?", customer: "Mijoz",
  },
  auth: {
    loginTitle: "Tizimga kirish", loginText: "Telefon raqamingiz va parolingizni kiriting", registerTitle: "Ro'yxatdan o'tish", registerText: "Bir daqiqada hisob yarating",
    phone: "Telefon raqam", password: "Parol", firstName: "Ism", lastName: "Familiya", email: "Email", age: "Yosh", address: "Manzil",
    noAccount: "Hisobingiz yo'qmi?", haveAccount: "Hisobingiz bormi?", loginBtn: "Kirish", registerBtn: "Ro'yxatdan o'tish", wrong: "Telefon yoki parol noto'g'ri",
    passwordHint: "Kamida 6 ta belgi", registered: "Hisob yaratildi. Endi tizimga kiring.",
  },
  profile: { title: "Profil", personal: "Shaxsiy ma'lumotlar", phoneLocked: "Telefon raqamini o'zgartirib bo'lmaydi" },
  admin: {
    title: "Admin panel", dashboard: "Boshqaruv", medications: "Dorilar", categories: "Kategoriyalar", catalogs: "Kataloglar", banners: "Bannerlar", orders: "Buyurtmalar", users: "Foydalanuvchilar",
    toShop: "Do'konga qaytish", stats: { medications: "Dorilar", orders: "Buyurtmalar", users: "Foydalanuvchilar", revenue: "Tushum" },
    newMedication: "Yangi dori", editMedication: "Dorini tahrirlash", name: "Nomi", image: "Rasm", imageKeep: "Bo'sh qoldirsangiz eski rasm qoladi",
    expiryDays: "Yaroqlilik muddati (kun)", quantity: "Miqdori", type: "Turi", status: "Holati", catalog: "Katalog", category: "Kategoriya",
    newCategory: "Yangi kategoriya", newCatalog: "Yangi katalog", newBanner: "Yangi banner", bannerTitle: "Sarlavha", bannerDescription: "Tavsif", medication: "Dori",
    role: "Rol", adminRole: "Admin", customerRole: "Mijoz", noAccess: "Bu sahifa faqat adminlar uchun", recentOrders: "So'nggi buyurtmalar", lowStock: "Kam qolgan dorilar",
  },
  errors: { required: "Majburiy maydon", minPassword: "Parol kamida 6 ta belgidan iborat bo'lsin", phone: "Format: +998901234567" },
  footer: { rights: "Barcha huquqlar himoyalangan", contact: "Aloqa", about: "MedPoint — ishonchli onlayn dorixona. Bitiruv loyihasi." },
};
export default uz;
