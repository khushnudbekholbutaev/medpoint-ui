const ru = {
  brand: "MedPoint",
  tagline: "Онлайн-аптека",
  nav: { home: "Главная", catalog: "Каталог", favorites: "Избранное", cart: "Корзина", orders: "Заказы", profile: "Профиль", admin: "Админ-панель", login: "Войти", register: "Регистрация", logout: "Выйти" },
  common: {
    search: "Поиск лекарств...", searchBtn: "Найти", loading: "Загрузка...", error: "Произошла ошибка", retry: "Повторить",
    save: "Сохранить", cancel: "Отмена", delete: "Удалить", edit: "Изменить", create: "Добавить", close: "Закрыть",
    confirmDelete: "Вы действительно хотите удалить?", back: "Назад", all: "Все", empty: "Ничего не найдено",
    prev: "Назад", next: "Вперёд", page: "Страница", actions: "Действия", yes: "Да", no: "Нет", networkError: "Нет связи с сервером. Проверьте, что backend запущен.",
    saved: "Сохранено", total: "Итого",
  },
  home: {
    heroTitle: "Нужные лекарства — в пару кликов",
    heroText: "Качественные препараты, доступные цены и быстрая доставка. Закажите безрецептурные лекарства прямо сейчас.",
    shopNow: "За покупками", popular: "Популярные", newArrivals: "Новинки", categories: "Категории", seeAll: "Смотреть все",
    features: { fast: "Быстрая доставка", fastText: "По Ташкенту в течение 24 часов", quality: "Гарантия качества", qualityText: "Только сертифицированные препараты", support: "Консультация фармацевта", supportText: "Ответим на ваши вопросы" },
  },
  med: {
    price: "Цена", producer: "Производитель", stock: "В наличии", pcs: "шт.", expiry: "Срок годности", category: "Категория",
    description: "Описание", addToCart: "В корзину", inCart: "В корзине", outOfStock: "Нет в наличии", inactive: "Не продаётся", prescription: "По рецепту", noPrescription: "Без рецепта",
    addFavorite: "В избранное", removeFavorite: "Убрать из избранного", notFound: "Лекарство не найдено", related: "Похожие лекарства",
    status: { 0: "Неактивно", 1: "Активно", 2: "Распродано" },
  },
  catalog: { title: "Каталог", allMeds: "Все лекарства", results: "результатов", searchFor: "Результаты поиска", filter: "Категории" },
  cart: {
    title: "Корзина", empty: "Корзина пуста", emptyText: "Выберите нужные лекарства в каталоге", goCatalog: "Перейти в каталог",
    summary: "Ваш заказ", items: "Товары", delivery: "Доставка", free: "Бесплатно", checkout: "Оформить заказ", remove: "Удалить",
    added: "Добавлено в корзину", loginRequired: "Войдите, чтобы пользоваться корзиной",
  },
  checkout: {
    title: "Оформление заказа", address: "Адрес доставки", payment: "Способ оплаты", card: "Банковская карта", cash: "Наличные", click: "Click", payme: "Payme",
    place: "Подтвердить и оплатить", success: "Заказ принят!", successText: "Номер вашего заказа", viewOrders: "Мои заказы",
  },
  favorites: { title: "Избранное", empty: "В избранном пусто", emptyText: "Отмечайте понравившиеся лекарства сердечком" },
  orders: {
    title: "Мои заказы", empty: "Заказов пока нет", order: "Заказ", date: "Дата", status: "Статус", total: "Итого", items: "Товары",
    active: "Активный", canceled: "Отменён", cancel: "Отменить", confirmCancel: "Отменить заказ?", customer: "Клиент",
  },
  auth: {
    loginTitle: "Вход", loginText: "Введите номер телефона и пароль", registerTitle: "Регистрация", registerText: "Создайте аккаунт за минуту",
    phone: "Номер телефона", password: "Пароль", firstName: "Имя", lastName: "Фамилия", email: "Email", age: "Возраст", address: "Адрес",
    noAccount: "Нет аккаунта?", haveAccount: "Уже есть аккаунт?", loginBtn: "Войти", registerBtn: "Зарегистрироваться", wrong: "Неверный телефон или пароль",
    passwordHint: "Минимум 6 символов", registered: "Аккаунт создан. Теперь войдите.",
  },
  profile: { title: "Профиль", personal: "Личные данные", phoneLocked: "Номер телефона изменить нельзя" },
  admin: {
    title: "Админ-панель", dashboard: "Обзор", medications: "Лекарства", categories: "Категории", catalogs: "Каталоги", banners: "Баннеры", orders: "Заказы", users: "Пользователи",
    toShop: "Вернуться в магазин", stats: { medications: "Лекарства", orders: "Заказы", users: "Пользователи", revenue: "Выручка" },
    newMedication: "Новое лекарство", editMedication: "Изменить лекарство", name: "Название", image: "Изображение", imageKeep: "Оставьте пустым, чтобы сохранить старое",
    expiryDays: "Срок годности (дней)", quantity: "Количество", type: "Тип", status: "Статус", catalog: "Каталог", category: "Категория",
    newCategory: "Новая категория", newCatalog: "Новый каталог", newBanner: "Новый баннер", bannerTitle: "Заголовок", bannerDescription: "Описание", medication: "Лекарство",
    role: "Роль", adminRole: "Админ", customerRole: "Клиент", noAccess: "Эта страница только для администраторов", recentOrders: "Последние заказы", lowStock: "Заканчиваются",
  },
  errors: { required: "Обязательное поле", minPassword: "Пароль должен быть не короче 6 символов", phone: "Формат: +998901234567" },
  footer: { rights: "Все права защищены", contact: "Контакты", about: "MedPoint — надёжная онлайн-аптека. Дипломный проект." },
};
export default ru;
