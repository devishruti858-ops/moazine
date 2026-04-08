import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { createRootRoute, createRoute } from "@tanstack/react-router";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Home from "./pages/Home";
import Issues from "./pages/Issues";
import ZineDetail from "./pages/ZineDetail";

const rootRoute = createRootRoute();

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const issuesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/issues",
  component: Issues,
});
const zineDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/issues/$id",
  component: ZineDetail,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: Admin,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  issuesRoute,
  zineDetailRoute,
  aboutRoute,
  adminRoute,
]);
const router = createRouter({ routeTree });

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* Fixed background layers */}
      <div id="canvas-bg" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
