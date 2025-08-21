// Deutsch: Strukturierter JSON-Logger (Winston)
// English: Structured JSON logger (Winston)

import winston from "winston";

const { combine, timestamp, json, errors } = winston.format;

export const logger = winston.createLogger({
	level: process.env.LOG_LEVEL || "info",
	format: combine(
		timestamp(),
		errors({ stack: true }),
		json()
	),
	defaultMeta: { service: "iso-check-web" },
	transports: [new winston.transports.Console()],
});



