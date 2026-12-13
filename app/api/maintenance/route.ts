import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const configPath = path.join(process.cwd(), "data", "maintenance.json");

const defaultState = {
  enabled: false,
  message: "سایت در حال تعمیر و نگهداری است. لطفاً کمی بعد مراجعه کنید.",
};

async function readState() {
  try {
    const raw = await fs.readFile(configPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return defaultState;
  }
}

async function writeState(data: { enabled: boolean; message: string }) {
  await fs.mkdir(path.dirname(configPath), { recursive: true });
  await fs.writeFile(configPath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
  const state = await readState();
  return NextResponse.json(state);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const current = await readState();
    const nextState = {
      enabled:
        typeof body.enabled === "boolean" ? body.enabled : current.enabled,
      message:
        typeof body.message === "string" && body.message.trim()
          ? body.message.trim()
          : current.message,
    };
    await writeState(nextState);
    return NextResponse.json(nextState);
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}