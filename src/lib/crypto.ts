// Deutsch: AES-GCM Helper für feldweise Verschlüsselung (DE/EN Kommentare)
// English: AES-GCM helper for field-level encryption (DE/EN comments)

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getKeyMaterial(secret: string): Promise<CryptoKey> {
	return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "PBKDF2" }, false, ["deriveKey"]);
}

async function deriveAesGcmKey(secret: string, salt: Uint8Array): Promise<CryptoKey> {
	const keyMaterial = await getKeyMaterial(secret);
	return crypto.subtle.deriveKey(
		{ name: "PBKDF2", salt, iterations: 100_000, hash: "SHA-256" },
		keyMaterial,
		{ name: "AES-GCM", length: 256 },
		false,
		["encrypt", "decrypt"],
	);
}

export async function encryptAesGcm(plaintext: string, secret: string): Promise<string> {
	const iv = crypto.getRandomValues(new Uint8Array(12));
	const salt = crypto.getRandomValues(new Uint8Array(16));
	const key = await deriveAesGcmKey(secret, salt);
	const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoder.encode(plaintext));
	const packed = new Uint8Array(salt.byteLength + iv.byteLength + ciphertext.byteLength);
	packed.set(salt, 0);
	packed.set(iv, salt.byteLength);
	packed.set(new Uint8Array(ciphertext), salt.byteLength + iv.byteLength);
	return Buffer.from(packed).toString("base64");
}

export async function decryptAesGcm(packedBase64: string, secret: string): Promise<string> {
	const packed = Buffer.from(packedBase64, "base64");
	const salt = packed.subarray(0, 16);
	const iv = packed.subarray(16, 28);
	const data = packed.subarray(28);
	const key = await deriveAesGcmKey(secret, salt);
	const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
	return decoder.decode(plaintext);
}



