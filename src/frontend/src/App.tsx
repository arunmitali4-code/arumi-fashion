import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductModal } from "@/components/ProductModal";
import { WishlistSidebar } from "@/components/WishlistSidebar";
import { Toaster } from "@/components/ui/sonner";
import { StoreProvider } from "@/context/StoreContext";
import { AboutPage } from "@/pages/AboutPage";
import { CollectionPage } from "@/pages/CollectionPage";
import { HomePage } from "@/pages/HomePage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <CartSidebar />
      <WishlistSidebar />
      <ProductModal />
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <HomePage />,
});

const womenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/women",
  component: () => (
    <CollectionPage
      category="women"
      title="Women"
      subtitle="Refined femininity for every occasion"
      heroImage="/assets/generated/collection-women.dim_800x500.jpg"
    />
  ),
});

const menRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/men",
  component: () => (
    <CollectionPage
      category="men"
      title="Men"
      subtitle="Sharp, timeless, effortlessly elegant"
      heroImage="/assets/generated/collection-men.dim_800x500.jpg"
    />
  ),
});

const newArrivalsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/new-arrivals",
  component: () => (
    <CollectionPage
      tag="new"
      title="New Arrivals"
      subtitle="The latest additions to the Arumi collection"
      heroImage="/assets/generated/hero-woman.dim_1400x800.jpg"
    />
  ),
});

const saleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sale",
  component: () => (
    <CollectionPage
      tag="sale"
      title="Sale"
      subtitle="Up to 40% off selected pieces — use code ARUMI20"
      heroImage="/assets/generated/hero-man.dim_700x900.jpg"
    />
  ),
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: () => <AboutPage />,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  womenRoute,
  menRoute,
  newArrivalsRoute,
  saleRoute,
  aboutRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <StoreProvider>
      <RouterProvider router={router} />
      <Toaster position="bottom-right" />
    </StoreProvider>
  );
}
