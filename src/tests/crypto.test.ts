// Deutsch/English: Unit-Tests für AES-GCM Crypto-Helper

import { encryptAesGcm, decryptAesGcm } from "@/lib/crypto";

describe("crypto aes-gcm", () => {
	it("encrypts and decrypts back", async () => {
		const secret = "test-secret-32bytes-length--------";
		const plaintext = "Hallo ISO 27001";
		const cipher = await encryptAesGcm(plaintext, secret);
		expect(typeof cipher).toBe("string");
		const back = await decryptAesGcm(cipher, secret);
		expect(back).toBe(plaintext);
	});

	it("fails with wrong secret", async () => {
		const secret = "test-secret-32bytes-length--------";
		const plaintext = "Hallo";
		const cipher = await encryptAesGcm(plaintext, secret);
		await expect(decryptAesGcm(cipher, "other-secret-32bytes-len-------"))
			.rejects.toBeDefined();
	});
});



