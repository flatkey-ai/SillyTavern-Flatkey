/**
 * Flatkey for SillyTavern.
 *
 * Adds "Flatkey" to the Chat Completion source list (group "Custom Providers"). SillyTavern makes the
 * connection, keeps the API key and sends the requests. This extension fills in the address, shows
 * only Flatkey's chat models in the model list, and adds one switch that turns a model's thinking off.
 * It never sees the API key and sends nothing anywhere itself.
 */

/* global SillyTavern */

const PROVIDER_ID = 'flatkey';
const SETTINGS_KEY = 'provider_flatkey';
const LOG_PREFIX = '[Flatkey]';

/** @type {import('../../../custom-providers.js').CustomProviderDefinition} */
const PROVIDER = {
    label: 'Flatkey',
    defaults: {
        custom_url: 'https://router.flatkey.ai/v1',
        custom_model: 'deepseek-v4-1-flash-1214',
    },
    models: {
        mode: 'discover',
        // Shown before the first connection. After that the list comes from Flatkey.
        suggestions: [
            { id: 'deepseek-v4-1-flash-1214', label: 'DeepSeek V4.1 Flash' },
            { id: 'deepseek-v4-flash', label: 'DeepSeek V4 Flash' },
            { id: 'deepseek-v4-pro', label: 'DeepSeek V4 Pro' },
            { id: 'glm-5.4', label: 'GLM 5.4' },
            { id: 'kimi-k3.1-pro', label: 'Kimi K3.1 Pro' },
            { id: 'qwen4-max', label: 'Qwen 4 Max' },
        ],
    },
    auth: { mode: 'bearer', required: true },
    documentationUrl: 'https://docs.flatkey.ai/guides/janitor-ai-sillytavern',
    supportUrl: 'https://github.com/flatkey-ai/SillyTavern-Flatkey/issues',
    note: 'Create an API key at console.flatkey.ai/keys.',
};

const DEFAULT_SETTINGS = { thinking: 'default' };

// Models that accept DeepSeek's switch for thinking.
const THINKING_SWITCH_MODELS = /^deepseek-v4/i;

/** @type {import('../../../custom-providers.js').Registration|null} */
let registration = null;

function getSettings() {
    const { extensionSettings } = SillyTavern.getContext();
    const saved = extensionSettings[SETTINGS_KEY] ??= {};
    return Object.assign(saved, { ...DEFAULT_SETTINGS, ...saved });
}

function isSelected() {
    return Boolean(registration) && SillyTavern.getContext().customProviders.active() === registration.id;
}

/** Adds the user's choice to a request that SillyTavern built for Flatkey. */
function onRequestReady(request, context) {
    if (!registration || context?.customProviderId !== registration.id) return;
    if (getSettings().thinking === 'off' && THINKING_SWITCH_MODELS.test(request.model ?? '')) {
        const line = 'thinking: { type: disabled }';
        request.custom_include_body = [request.custom_include_body, line].filter(Boolean).join('\n');
    }
}

/** Flatkey's list also holds picture and video models. A chat can't use them, so they are left out here. */
async function hideOtherModels() {
    if (!isSelected()) return;
    const { model_list: models } = await import('../../../openai.js');
    const others = new Set(models.filter(model => model.type && model.type !== 'text').map(model => model.id));
    for (const option of document.querySelectorAll('#model_custom_select option')) {
        if (others.has(option.value)) option.remove();
    }
}

function renderSettings() {
    const slot = document.getElementById('custom_provider_extension_settings');
    if (!slot || !isSelected() || slot.childElementCount) return;

    const settings = getSettings();
    const label = document.createElement('label');
    label.textContent = 'Thinking (DeepSeek models)';
    label.title = 'Off gives shorter waiting times and uses fewer tokens.';
    const select = document.createElement('select');
    select.id = 'flatkey_thinking';
    select.className = 'text_pole';
    select.add(new Option('Model default', 'default'));
    select.add(new Option('Off', 'off'));
    select.value = settings.thinking;
    select.addEventListener('change', () => {
        settings.thinking = select.value;
        SillyTavern.getContext().saveSettingsDebounced();
    });
    label.append(select);
    slot.append(label);
}

export function onActivate() {
    if (registration) return;

    const { customProviders, eventSource, eventTypes } = SillyTavern.getContext();
    if (customProviders?.apiVersion !== 1) {
        console.warn(LOG_PREFIX, 'This extension needs SillyTavern 1.20.0 or newer. Nothing was added.');
        return;
    }

    try {
        registration = customProviders.register(PROVIDER_ID, PROVIDER);
    } catch (error) {
        console.error(LOG_PREFIX, 'Could not add the provider:', error);
        return;
    }

    eventSource.on(eventTypes.CHAT_COMPLETION_SETTINGS_READY, onRequestReady);
    eventSource.on(eventTypes.ONLINE_STATUS_CHANGED, hideOtherModels);
    eventSource.on(eventTypes.CUSTOM_CONNECTION_CHANGED, renderSettings);
    eventSource.on(eventTypes.CHATCOMPLETION_SOURCE_CHANGED, renderSettings);
    renderSettings();
}

export function onDisable() {
    if (!registration) return;

    const { eventSource, eventTypes } = SillyTavern.getContext();
    eventSource.removeListener(eventTypes.CHAT_COMPLETION_SETTINGS_READY, onRequestReady);
    eventSource.removeListener(eventTypes.ONLINE_STATUS_CHANGED, hideOtherModels);
    eventSource.removeListener(eventTypes.CUSTOM_CONNECTION_CHANGED, renderSettings);
    eventSource.removeListener(eventTypes.CHATCOMPLETION_SOURCE_CHANGED, renderSettings);
    registration.unregister();
    registration = null;
}
