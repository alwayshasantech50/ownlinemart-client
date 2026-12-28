import "./globals.css";

import ToastProvider from "@/components/providers/ToastProvider";

import {
  WishlistProvider,
} from "@/components/providers/WishlistProvider";

import FloatingMarketplaceTools from "@/components/support/FloatingMarketplaceTools";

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
        <WishlistProvider>
          {children}

          <FloatingMarketplaceTools />
        </WishlistProvider>

        <ToastProvider />
      </body>
    </html>
  );
};

export default RootLayout;