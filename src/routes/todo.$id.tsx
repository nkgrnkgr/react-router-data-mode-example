import type { LoaderFunctionArgs } from "react-router-dom";
import { Link, useLoaderData } from "react-router-dom";
import type { Todo } from "../types/todo";

export async function loader({ params }: LoaderFunctionArgs): Promise<Todo> {
	await new Promise((resolve) => setTimeout(resolve, 2000));
	const { id } = params;
	if (!id) {
		throw new Response("Todo ID is required", { status: 400 });
	}

	const response = await fetch(
		`https://jsonplaceholder.typicode.com/todos/${id}`,
	);
	if (!response.ok) {
		throw new Response("Todo not found", { status: response.status });
	}
	return response.json();
}

export default function TodoDetail() {
	const todo = useLoaderData() as Todo;

	return (
		<div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
			<Link
				to="/"
				style={{
					display: "inline-block",
					marginBottom: "1rem",
					color: "#646cff",
					textDecoration: "none",
				}}
			>
				← 一覧に戻る
			</Link>
			<div
				style={{
					padding: "2rem",
					border: "1px solid #ccc",
					borderRadius: "8px",
					backgroundColor: todo.completed ? "#e8f5e9" : "#fff3e0",
				}}
			>
				<h1>Todo詳細</h1>
				<div style={{ marginTop: "1.5rem" }}>
					<div style={{ marginBottom: "1rem" }}>
						<strong>ID:</strong> {todo.id}
					</div>
					<div style={{ marginBottom: "1rem" }}>
						<strong>タイトル:</strong> {todo.title}
					</div>
					<div style={{ marginBottom: "1rem" }}>
						<strong>状態:</strong>{" "}
						<span style={{ color: todo.completed ? "green" : "orange" }}>
							{todo.completed ? "完了" : "未完了"}
						</span>
					</div>
					<div style={{ marginBottom: "1rem" }}>
						<strong>User ID:</strong> {todo.userId}
					</div>
				</div>
			</div>
		</div>
	);
}
