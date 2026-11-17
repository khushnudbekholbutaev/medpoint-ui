const en = {
  brand: "MedPoint",
  tagline: "Online pharmacy",
  nav: { home: "Home", catalog: "Catalog", favorites: "Favorites", cart: "Cart", orders: "Orders", profile: "Profile", admin: "Admin panel", login: "Log in", register: "Sign up", logout: "Log out" },
  common: {
    search: "Search medicines...", searchBtn: "Search", loading: "Loading...", error: "Something went wrong", retry: "Try again",
    save: "Save", cancel: "Cancel", delete: "Delete", edit: "Edit", create: "Add", close: "Close",
    confirmDelete: "Are you sure you want to delete this?", back: "Back", all: "All", empty: "Nothing found",
    prev: "Previous", next: "Next", page: "Page", actions: "Actions", yes: "Yes", no: "No", networkError: "Can't reach the server. Check that the backend is running.",
    saved: "Saved", total: "Total",
  },
  home: {
    heroTitle: "The medicines you need, in a few clicks",
    heroText: "Quality medicines, fair prices and fast delivery. Order over-the-counter medicines right now.",
    shopNow: "Shop now", popular: "Popular", newArrivals: "New arrivals", categories: "Categories", seeAll: "See all",
    features: { fast: "Fast delivery", fastText: "Within 24 hours across Tashkent", quality: "Quality guarantee", qualityText: "Certified medicines only", support: "Pharmacist advice", supportText: "We answer your questions" },
  },
  med: {
    price: "Price", producer: "Producer", stock: "In stock", pcs: "pcs", expiry: "Expiry date", category: "Category",
    description: "Description", addToCart: "Add to cart", inCart: "In cart", outOfStock: "Sold out", inactive: "Not for sale", prescription: "Prescription", noPrescription: "No prescription",
    addFavorite: "Add to favorites", removeFavorite: "Remove from favorites", notFound: "Medicine not found", related: "Similar medicines",
    status: { 0: "Inactive", 1: "Active", 2: "Sold out" },
  },
  catalog: { title: "Catalog", allMeds: "All medicines", results: "results", searchFor: "Search results", filter: "Categories" },
  cart: {
    title: "Cart", empty: "Your cart is empty", emptyText: "Pick the medicines you need from the catalog", goCatalog: "Go to catalog",
    summary: "Order summary", items: "Items", delivery: "Delivery", free: "Free", checkout: "Checkout", remove: "Remove",
    added: "Added to cart", loginRequired: "Log in to use the cart",
  },
  checkout: {
    title: "Checkout", address: "Delivery address", payment: "Payment method", card: "Bank card", cash: "Cash", click: "Click", payme: "Payme",
    place: "Confirm and pay", success: "Order placed!", successText: "Your order number", viewOrders: "My orders",
  },
  favorites: { title: "Favorites", empty: "No favorites yet", emptyText: "Tap the heart on medicines you like" },
  orders: {
    title: "My orders", empty: "No orders yet", order: "Order", date: "Date", status: "Status", total: "Total", items: "Items",
    active: "Active", canceled: "Canceled", cancel: "Cancel", confirmCancel: "Cancel this order?", customer: "Customer",
  },
  auth: {
    loginTitle: "Log in", loginText: "Enter your phone number and password", registerTitle: "Create account", registerText: "It takes a minute",
    phone: "Phone number", password: "Password", firstName: "First name", lastName: "Last name", email: "Email", age: "Age", address: "Address",
    noAccount: "No account yet?", haveAccount: "Already have an account?", loginBtn: "Log in", registerBtn: "Sign up", wrong: "Wrong phone or password",
    passwordHint: "At least 6 characters", registered: "Account created. Please log in.",
  },
  profile: { title: "Profile", personal: "Personal details", phoneLocked: "Phone number can't be changed" },
  admin: {
    title: "Admin panel", dashboard: "Dashboard", medications: "Medicines", categories: "Categories", catalogs: "Catalogs", banners: "Banners", orders: "Orders", users: "Users",
    toShop: "Back to shop", stats: { medications: "Medicines", orders: "Orders", users: "Users", revenue: "Revenue" },
    newMedication: "New medicine", editMedication: "Edit medicine", name: "Name", image: "Image", imageKeep: "Leave empty to keep the current image",
    expiryDays: "Shelf life (days)", quantity: "Quantity", type: "Type", status: "Status", catalog: "Catalog", category: "Category",
    newCategory: "New category", newCatalog: "New catalog", newBanner: "New banner", bannerTitle: "Title", bannerDescription: "Description", medication: "Medicine",
    role: "Role", adminRole: "Admin", customerRole: "Customer", noAccess: "This page is for admins only", recentOrders: "Recent orders", lowStock: "Low stock",
  },
  errors: { required: "Required", minPassword: "Password must be at least 6 characters", phone: "Format: +998901234567" },
  footer: { rights: "All rights reserved", contact: "Contact", about: "MedPoint is a reliable online pharmacy. Graduation project." },
};
export default en;
