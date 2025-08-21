// Deutsch: Einfache Anti-Replay-Cache für Webhook-Idempotenzkeys
// English: Simple anti-replay cache for webhook idempotency keys

const ttlMs = 10 * 60 * 1000; // 10 Minuten
const cache = new Map<string, number>();

export function rememberKey(key: string): boolean {
	const now = Date.now();
	// Drop expired
	for (const [k, exp] of cache.entries()) {
		if (exp < now) cache.delete(k);
	}
	if (cache.has(key)) return false;
	cache.set(key, now + ttlMs);
	return true;
}



