/**
 * Deutsch: Basis-Jest-Konfiguration für TS/ESM im Projekt.
 * English: Basic Jest config for TS/ESM in the project.
 */

module.exports = {
	transform: {
		"^.+\\.(t|j)sx?$": [
			"ts-jest",
			{
				tsconfig: "tsconfig.json",
				useESM: true,
			},
		],
	},
	testEnvironment: "jsdom",
	moduleNameMapper: {
		"^@/(.*)$": "<rootDir>/src/$1",
	},
	moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
	extensionsToTreatAsEsm: [".ts", ".tsx"],
};



