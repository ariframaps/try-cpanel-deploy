"use client";
import { useState, useEffect } from "react";

export default function Home() {
	const [status, setStatus] = useState("Testing connection...");
	const [details, setDetails] = useState("");

	useEffect(() => {
		fetch("/api/test-db")
			.then((res) => res.json())
			.then((data) => {
				setStatus(data.status);
				setDetails(data.message);
			})
			.catch(() => setStatus("Failed to reach API"));
	}, []);

	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
			<div className="z-10 w-full max-w-md p-8 rounded-xl border border-gray-700 bg-gray-800 text-center">
				<h1 className="text-2xl font-bold mb-4">Database Connection Check</h1>

				<div
					className={`text-lg font-mono p-2 rounded mb-4 ${
						status === "Connected" ? "text-green-400" : "text-red-400"
					}`}>
					Status: {status}
				</div>

				<p className="text-gray-400 text-sm italic">
					{details ||
						"Attempting to communicate with the remote MySQL instance..."}
				</p>

				<div className="mt-6 text-left text-xs text-gray-500">
					<p>Target Host: {process.env.NEXT_PUBLIC_DB_HOST || "Remote Host"}</p>
					<p className="mt-2 text-[10px]">
						Note: Ensure your DB provider has whitelisted Vercel's IP ranges or
						allows 0.0.0.0/0 if using a dynamic provider.
					</p>
				</div>
			</div>
		</main>
	);
}
