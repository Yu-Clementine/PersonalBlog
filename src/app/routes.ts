import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./components/HomePage";
import ArticleDetail from "./components/ArticleDetail";
import ArticlesPage from "./components/ArticlesPage";
import WorksPage from "./components/WorksPage";
import WorkDetail from "./components/WorkDetail";
import AboutPage from "./components/AboutPage";
import ResourcesPage from "./components/ResourcesPage";
import LifeDetailPage from "./components/LifeDetailPage";
import LogtoCallbackPage from "./components/LogtoCallbackPage";
import NotFoundPage from "./components/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "article/:id", Component: ArticleDetail },
      { path: "articles", Component: ArticlesPage },
      { path: "work/:id", Component: WorkDetail },
      { path: "works", Component: WorksPage },
      { path: "resources", Component: ResourcesPage },
      { path: "about", Component: AboutPage },
      { path: "callback", Component: LogtoCallbackPage },
      { path: "life/:id", Component: LifeDetailPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);