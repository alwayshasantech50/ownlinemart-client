# OwnlineMart — Digital Product Marketplace

**Discover. Create. Own.**

OwnlineMart is a full-stack, multi-vendor digital product marketplace that connects independent creators with customers looking for high-quality digital resources.

The platform enables buyers to discover, compare, purchase and securely download digital products while providing sellers with product management, sales analytics and earnings tracking tools.

## Live Links

- [Live Website](https://ownlinemart-client.vercel.app)
- [Live Server](https://ownlinemart-server.vercel.app)

## GitHub Repositories

- [Client Repository](https://github.com/alwayshasantech50/ownlinemart-client)
- [Server Repository](https://github.com/alwayshasantech50/ownlinemart-server)

## Key Features

- **Multi-Vendor Marketplace:** Explore website templates, UI kits, source-code packages, graphics, e-books, presentation templates, sports resources and gaming products.
- **Product Discovery:** Dynamic search, category filtering, price filtering, rating filtering, file-type filtering, sorting and pagination.
- **Secure Authentication:** Email and password registration, Google authentication and persistent user sessions powered by Better Auth.
- **Role-Based Dashboards:** Dedicated Buyer, Seller and Administrator dashboards with role-specific permissions.
- **Secure Checkout:** SSLCommerz sandbox payment integration with server-side transaction verification.
- **Digital Downloads:** Protected downloadable files accessible to verified purchasers.
- **Product Reviews:** Verified buyers can create, update and delete product reviews.
- **Wishlist:** Buyers can save and manage their favorite digital products.
- **Product Comparison:** Compare up to three products side by side.
- **Recently Viewed Products:** Revisit previously explored products.
- **AI Product Finder:** Gemini-powered recommendations based on project requirements, budget and product preferences.
- **AI Buddy22L:** An interactive marketplace support chatbot with a dedicated knowledge base.
- **Responsive Interface:** Mobile-friendly layouts, animated components and consistent visual styling.

## Buyer Dashboard

- Purchase history
- Secure product downloads
- Review management
- Wishlist management
- Profile management

## Seller Dashboard

- Product submission and management
- Product approval status
- Sales analytics
- Earnings tracking
- Customer reviews
- Creator profile management

## Admin Dashboard

- User and role management
- Account blocking and reactivation
- Seller application approval
- Product and category management
- Order and payment monitoring
- Customer review moderation
- Marketplace analytics

## Technology Stack

### Frontend

- JavaScript (ES6+)
- React.js
- Next.js App Router
- Tailwind CSS
- DaisyUI
- Motion
- Lucide React
- React Icons

### Backend and External Services

- Node.js
- Express.js
- MongoDB Atlas
- Better Auth
- JWT authentication
- Supabase Storage
- SSLCommerz Sandbox
- Google OAuth
- Google AI Studio and Gemini API
- ImgBB

### Development Tools

- Visual Studio Code
- Git and GitHub
- Cloudflare Tunnel for local payment callback testing
- Vercel for deployment

## Running the Client Locally

1. Install the project dependencies.

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root.

   ```env
   NEXT_PUBLIC_SERVER_URL=http://localhost:7000
   ```

3. Start the Express backend separately.

4. Start the Next.js development server.

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Production Build

```bash
npm run build
```

## Security

Sensitive backend credentials are stored in server environment variables and are not exposed to the client. Protected API operations require authentication and appropriate role and ownership verification.

## Payment Environment

OwnlineMart uses SSLCommerz Sandbox for educational payment testing. Real financial transactions are not enabled.

## Developer

Developed by Al Amin Hasan.

OwnlineMart — All rights reserved by Luminous.