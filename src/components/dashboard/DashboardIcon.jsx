import {
  LayoutDashboard,
  ShoppingBag,
  Download,
  Star,
  Heart,
  UserRound,
  PackagePlus,
  Boxes,
  ClipboardList,
  Wallet,
  UsersRound,
  Store,
  CreditCard,
} from "lucide-react";

const icons = {
  overview: LayoutDashboard,
  purchases: ShoppingBag,
  downloads: Download,
  reviews: Star,
  wishlist: Heart,
  profile: UserRound,
  addProduct: PackagePlus,
  products: Boxes,
  sales: ClipboardList,
  earnings: Wallet,
  users: UsersRound,
  sellers: Store,
  payments: CreditCard,
};

const DashboardIcon = ({ name, size = 20, className = "" }) => {
  const Icon = icons[name] || LayoutDashboard;

  return <Icon size={size} className={className} aria-hidden="true" />;
};

export default DashboardIcon;
