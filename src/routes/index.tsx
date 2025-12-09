import { Link, useLoaderData } from "react-router-dom";
import type { Todo } from "../types/todo";

export async function loader(): Promise<Todo[]> {
	await new Promise((resolve) => setTimeout(resolve, 2000));
	const response = await fetch("https://jsonplaceholder.typicode.com/todos");
	if (!response.ok) {
		throw new Response("Failed to fetch todos", { status: response.status });
	}
	return response.json();
}

export default function Index() {
	const todos = useLoaderData() as Todo[];

	return (
		<div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
			<h1>Todo一覧</h1>
			<ul style={{ listStyle: "none", padding: 0 }}>
				{todos.map((todo) => (
					<li
						key={todo.id}
						style={{
							marginBottom: "1rem",
							padding: "1rem",
							border: "1px solid #ccc",
							borderRadius: "8px",
							backgroundColor: todo.completed ? "#e8f5e9" : "#fff3e0",
						}}
					>
						<Link
							to={`/todo/${todo.id}`}
							style={{
								textDecoration: "none",
								color: "#646cff",
								display: "block",
							}}
						>
							<div style={{ fontWeight: "bold" }}>
								{todo.completed ? "✓" : "○"} {todo.title}
							</div>
							<div
								style={{
									fontSize: "0.9em",
									color: "#666",
									marginTop: "0.5rem",
								}}
							>
								User ID: {todo.userId}
							</div>
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
