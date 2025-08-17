"use client";

// Deutsch: Login-Seite mit OAuth-Default und optionaler Basic-Auth (i18n)
// English: Login page with OAuth default and optional Basic Auth (i18n)

import OAuthButton from "@/components/auth/OAuthButton";
import BasicAuthForm from "@/components/auth/BasicAuthForm";
import { useTranslations } from "next-intl";

export default function LoginPage() {
    const t = useTranslations();
    const basicEnabled = (process.env.NEXT_PUBLIC_AUTH_BASIC_ENABLED ?? "false") === "true";
    return (
        <main className="min-h-dvh flex items-center justify-center p-6">
            <div className="w-full max-w-md rounded-lg border p-6 space-y-4">
                <h1 className="text-xl font-semibold">{t("login.title")}</h1>
                <p className="text-sm text-gray-500">OAuth (Azure Entra ID) ist Standard. Basic Auth optional.</p>
                <div className="space-y-2">
                    <OAuthButton />
                    {basicEnabled ? (
                        <>
                            <div className="text-xs text-gray-500">{t("login.basic")}</div>
                            <BasicAuthForm />
                        </>
                    ) : (
                        <div className="text-xs text-gray-500">{t("login.disabled")}</div>
                    )}
                </div>
            </div>
        </main>
    );
}


