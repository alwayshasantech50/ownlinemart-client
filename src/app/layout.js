import "./globals.css";
import ToastProvider from "@/components/providers/ToastProvider";

export const metadata = {
  title: {
    default: "OwnlineMart — Digital Product Marketplace",
    template: "%s | OwnlineMart",
  },
  description:
    "Discover, purchase, and sell creative digital products on OwnlineMart.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en" data-theme="light">
      <body className="antialiased">
        {children}
        <ToastProvider />
      </body>
    </html>
  );
};

export default RootLayout;