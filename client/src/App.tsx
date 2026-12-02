import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
const NotFound = lazy(() => import("@/pages/NotFound"));
const BlogHome = lazy(() => import("./pages_blog/Home"));
const BlogPost = lazy(() => import("./pages_blog/BlogPost"));
const Privacidade = lazy(() => import("./pages/Privacidade"));
const Termos = lazy(() => import("./pages/Termos"));
const KitRelatorio = lazy(() => import("./pages/KitRelatorio"));


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/blog"} component={BlogHome} />
      <Route path={"/blog/:slug"} component={BlogPost} />
      <Route path={"/politica-de-privacidade"} component={Privacidade} />
      <Route path={"/termos-de-uso"} component={Termos} />
      <Route path={"/kit-relatorio"} component={KitRelatorio} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
        <TooltipProvider>
          <Toaster />
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Router />
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
// Deploy trigger: Fri May  1 07:13:15 EDT 2026
