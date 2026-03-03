import { createConfig, cookieStorage } from "@account-kit/react";
import { QueryClient } from "@tanstack/react-query";
import { sepolia, alchemy } from "@account-kit/infra";

export const config = createConfig(
    {
        transport: alchemy({
            apiKey: import.meta.env.VITE_ALCHEMY_API_KEY || "demo-api-key",
        }),
        chain: sepolia,
        ssr: true,
        storage: cookieStorage,
        enablePopupOauth: true,
    },
    {
        auth: {
            sections: [
                [{ type: "email" }],
                [
                    { type: "passkey" },
                    { type: "social", authProviderId: "google", mode: "popup" },
                ],
            ],
            addPasskeyOnSignup: true,
        },
    },
);

export const queryClient = new QueryClient();
