import { NextResponse } from "next/server";
export const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
export const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: cors });
export const options = () => new NextResponse(null, { status: 204, headers: cors });
