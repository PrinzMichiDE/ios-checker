// Deutsch: Einfache Rate-Limit-Implementierung (pro Key/IP) im Speicher
// English: Simple in-memory rate limiter (per key/IP)

type Bucket = { count: number; resetAt: number };

const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000);
const maxRequests = Number(process.env.RATE_LIMIT_MAX ?? 100);

const buckets = new Map<string, Bucket>();

export function rateLimitKeyParts(parts: Array<string | undefined | null>): string {
	return parts.filter(Boolean).join(":");
}

export function checkRateLimit(key: string): { allowed: boolean; remaining: number; resetAt: number } {
	const now = Date.now();
	const bucket = buckets.get(key);

	if (!bucket || now > bucket.resetAt) {
		const next: Bucket = { count: 1, resetAt: now + windowMs };
		buckets.set(key, next);
		return { allowed: true, remaining: Math.max(0, maxRequests - next.count), resetAt: next.resetAt };
	}

	if (bucket.count >= maxRequests) {
		return { allowed: false, remaining: 0, resetAt: bucket.resetAt };
	}

	bucket.count += 1;
	buckets.set(key, bucket);
	return { allowed: true, remaining: Math.max(0, maxRequests - bucket.count), resetAt: bucket.resetAt };
}



