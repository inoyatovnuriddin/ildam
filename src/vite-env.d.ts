/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_TELEGRAM_TOKEN: string;
    readonly VITE_CHAT_ID_1: string;
    readonly VITE_CHAT_ID_2: string;
    readonly VITE_CHAT_ID_3: string;
    readonly VITE_CHAT_ID_4: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
