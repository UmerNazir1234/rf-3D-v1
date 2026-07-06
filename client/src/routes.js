import React from "react";

const Dashboard = React.lazy(() => import("./views/dashboard/Dashboard"));
const Editor = React.lazy(() => import("./views/raven/Index"));
const View = React.lazy(() => import("./views/ravenView/Index"));

const routes = [
  { path: "/", exact: true, name: "Home" },
  { path: "/dashboard", name: "Dashboard", element: Dashboard },
];

export const customizeRoutes = [{ path: "", name: "Editor", element: Editor }];

export const ravenPublicRoutes = [{ path: "", name: "View", element: View }];

export default routes;
