import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./assets/css/app.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import TaskPage from "./pages/TaskPage";
import ComponenteDeClasse from "./components/ComponenteDeClasse.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
    },
    {
        path: "/task",
        element: <TaskPage />,
    },
    {
        path: "/componente-classe",
        element: <ComponenteDeClasse />,
    },
]);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
