import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
	try {
		// Basic query to check connection
		const [rows] = await pool.query("SELECT 1 + 1 AS result");

		return NextResponse.json({
			status: "Connected",
			message: "Database connection successful!",
			data: rows,
		});
	} catch (error: any) {
		return NextResponse.json(
			{
				status: "Error",
				message: error.message,
			},
			{ status: 500 },
		);
	}
}
