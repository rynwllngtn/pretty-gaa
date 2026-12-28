import { browser } from 'wxt/browser';

const ENABLED_KEY = 'enabled';

export async function isExtensionEnabled(): Promise<boolean> {
    const result = await browser.storage.local.get(ENABLED_KEY);
    return result[ENABLED_KEY] !== false;
}

export async function setExtensionEnabled(enabled: boolean): Promise<void> {
    await browser.storage.local.set({ [ENABLED_KEY]: enabled });
}