// Deutsch: Einheitliche API-Response-Helper
// English: Unified API response helpers

import { NextResponse } from "next/server";

export type ApiSuccess<T> = {
	success: true;
	data: T;
	meta?: Record<string, unknown>;
};

export type ApiError = {
	success: false;
	error: string; // maschinenlesbarer Fehlercode / machine-readable error code
	details?: unknown;
	meta?: Record<string, unknown>;
};

export function ok<T>(data: T, init?: ResponseInit & { meta?: Record<string, unknown> }) {
	return NextResponse.json<ApiSuccess<T>>(
		{ success: true, data, meta: init?.meta },
		init
	);
}

export function err(error: string, init?: ResponseInit & { details?: unknown; meta?: Record<string, unknown> }) {
	return NextResponse.json<ApiError>(
		{ success: false, error, details: init?.details, meta: init?.meta },
		init
	);
}



