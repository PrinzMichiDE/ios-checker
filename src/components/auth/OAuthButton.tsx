"use client";

import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";

export default function OAuthButton() {
	const t = useTranslations();
	const hasAzureConfig = !!process.env.NEXT_PUBLIC_AZURE_AD_CLIENT_ID;
	
	if (!hasAzureConfig) {
		return (
			<div className="w-full rounded-md bg-gray-300 text-gray-600 py-2 text-center">
				Azure AD nicht konfiguriert
			</div>
		);
	}
	
	return (
		<button
			className="w-full rounded-md bg-black text-white py-2"
			onClick={() => signIn("azure-ad")}
		>
			{t("login.oauth")}
		</button>
	);
}


