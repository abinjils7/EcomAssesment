# Morrow Market

A role based marketplace starter built with Next.js App Router, RTK Query, MongoDB/Mongoose, Cloudinary, and Razorpay.

## Run locally

1. Install Node.js 20+ and create a MongoDB database (Atlas or local).
2. Copy `.env.example` to `.env.local` and fill in MongoDB and JWT values.
3. Install dependencies with `npm install`.
4. Create the app's separate MongoDB database and collections by running `npm run init-db`.
5. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local`, then run `npm run seed-admin` to create the initial admin.
6. Start the app with `npm run dev` and visit `http://localhost:3000`.
7. Create a normal account, then use the admin dashboard to grant the `sales` role.

For disposable demo users and sample products, run `npm run seed-demo`. It generates credentials once, stores them in ignored `.env.local`, and prints them for you.
To add the category catalog later, run `npm run seed-catalog`; it creates two sample products in each of Home, Accessories, Lifestyle, and Outdoors for the demo sales account.
To attach the matching Cloudinary stock photos to those products, run `npm run seed-images`.

## Roles and features

- **Admin:** all product permissions, order overview, and user role management.
- **Sales:** create products and manage only products they own; view orders containing their products.
- **User:** browse/search products, manage a personal cart and wishlist, and see personal orders.
- Passwords are bcrypt hashed. The session JWT is stored in an HTTP-only cookie. Product ownership and role checks are enforced in API routes.
- Cloudinary upload stores the returned secure image URL on products.
- Razorpay checkout is configured in test mode through credentials. The server verifies the checkout HMAC signature before marking the order paid and clearing the cart.

## Environment variables

See `.env.example`. Never commit `.env.local` or real credentials. Razorpay requires test `KEY_ID` and `KEY_SECRET`; Cloudinary requires cloud name, API key, and API secret.

## API overview

`/api/auth/{register,login,logout,me}`, `/api/products`, `/api/cart`, `/api/wishlist`, `/api/orders`, `/api/upload`, `/api/payment/{order,verify}`, and `/api/admin/users`.

## Limitations / launch checklist

- New signups receive the `user` role; run the seed command for the first admin and grant sellers from its dashboard.
- Configure a production `JWT_SECRET`, MongoDB network access, Cloudinary, and Razorpay test keys before trying hosted integrations.
- Razorpay requires its checkout script and successful test payment to verify the full purchase flow. Add screenshots and deployed URLs after deployment.
- For production, add rate limiting, CSRF protections for cookie-authenticated mutations, stock reservation/validation, pagination, and order status controls.

## Deploy

Deploy this Next.js app to Vercel and add the same environment variables in project settings. MongoDB Atlas must allow the deployment to connect. Keep all API keys server-side; only the Razorpay key ID is returned for opening checkout.
