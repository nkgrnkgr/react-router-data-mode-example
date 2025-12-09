import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Index, { loader as indexLoader } from "./routes/index";
import TodoDetail, { loader as todoLoader } from "./routes/todo.$id";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Index />,
		loader: indexLoader,
	},
	{
		path: "/todo/:id",
		element: <TodoDetail />,
		loader: todoLoader,
	},
]);

function App() {
	return <RouterProvider router={router} />;
}

export default App;
