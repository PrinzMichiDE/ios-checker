"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

const schema = z.object({
	username: z.string().min(1),
	password: z.string().min(12),
});

type FormData = z.infer<typeof schema>;

export default function BasicAuthForm() {
	const t = useTranslations();
	const router = useRouter();
	const [error, setError] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const defaultUsername = process.env.NEXT_PUBLIC_BASIC_AUTH_DEFAULT_USERNAME ?? "";
	const defaultPassword = process.env.NEXT_PUBLIC_BASIC_AUTH_DEFAULT_PASSWORD ?? "";
	const { register, handleSubmit, formState } = useForm<FormData>({
		resolver: zodResolver(schema),
		defaultValues: {
			username: process.env.NODE_ENV !== "production" ? defaultUsername : "",
			password: process.env.NODE_ENV !== "production" ? defaultPassword : "",
		},
	});
	const onSubmit = async (data: FormData) => {
		setError(null);
		setIsLoading(true);
		
		try {
			const res = await signIn("credentials", {
				username: data.username,
				password: data.password,
				redirect: false,
			});
			
			if (res?.ok) {
				// Erfolgreicher Login - manuell auf Dashboard umleiten
				router.push("/dashboard");
			} else {
				setError(t("login.error"));
			}
		} catch (error) {
			setError(t("login.error"));
		} finally {
			setIsLoading(false);
		}
	};
	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
			<input
				{...register("username")}
				placeholder={t("login.username")}
				autoComplete="username"
				className="w-full border rounded px-3 py-2"
			/>
			<input
				{...register("password")}
				placeholder={t("login.password")}
				type="password"
				autoComplete="current-password"
				className="w-full border rounded px-3 py-2"
			/>
			<button 
				type="submit" 
				disabled={isLoading}
				className="w-full rounded bg-gray-800 text-white py-2 disabled:opacity-50 disabled:cursor-not-allowed"
			>
				{isLoading ? "Anmelden..." : t("login.submit")}
			</button>
			{(formState.errors.username || formState.errors.password) && (
				<div className="text-sm text-red-600">{t("login.validation")}</div>
			)}
			{error && <div className="text-sm text-red-600">{error}</div>}
			<p className="text-xs text-gray-500">{t("login.basic")}</p>
		</form>
	);
}


