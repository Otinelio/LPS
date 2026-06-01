import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-gold">404</h1>
        <h2 className="mt-4 font-display text-2xl text-ivory">Page introuvable</h2>
        <p className="mt-2 text-sm text-ivory/60">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-gold">Retour à l'accueil</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-ivory">Une erreur est survenue</h1>
        <p className="mt-3 text-sm text-ivory/60">
          Veuillez réessayer ou revenir à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-gold"
          >
            Réessayer
          </button>
          <Link to="/" className="btn-outline-gold">Accueil</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0A0A0A" },
      { title: "LPV — La Parfumerie en Ville | Luxe & Parfums à Lomé" },
      {
        name: "description",
        content:
          "Première boutique de produits authentiques et de luxe au Togo. Dior, Chanel, Hermès, Guerlain et plus de 100 grandes marques à Lomé.",
      },
      { property: "og:site_name", content: "La Parfumerie en Ville" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "LPV — La Parfumerie en Ville | Luxe & Parfums à Lomé" },
      { name: "twitter:title", content: "LPV — La Parfumerie en Ville | Luxe & Parfums à Lomé" },
      { name: "description", content: "LPV Elegance is a multi-page luxury e-commerce web application for a high-end perfume and lifestyle boutique." },
      { property: "og:description", content: "LPV Elegance is a multi-page luxury e-commerce web application for a high-end perfume and lifestyle boutique." },
      { name: "twitter:description", content: "LPV Elegance is a multi-page luxury e-commerce web application for a high-end perfume and lifestyle boutique." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0f9848e3-7c54-4452-9f49-bc1a0be4d303/id-preview-da160bfe--8fa98fb3-ce42-42d2-8d87-b7281ff92a83.lovable.app-1780148645016.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0f9848e3-7c54-4452-9f49-bc1a0be4d303/id-preview-da160bfe--8fa98fb3-ce42-42d2-8d87-b7281ff92a83.lovable.app-1780148645016.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Montserrat:wght@300;400;500;600;700&family=Lato:wght@300;400;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr-TG">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const isAdmin = router.state.location.pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      {!isAdmin && <Navbar />}
      <main className={isAdmin ? "" : "min-h-screen"}>
        <Outlet />
      </main>
      {!isAdmin && <Footer />}
    </QueryClientProvider>
  );
}
