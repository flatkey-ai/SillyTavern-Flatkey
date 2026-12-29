# Flatkey for SillyTavern

Adds **Flatkey** to SillyTavern's Chat Completion sources. Pick it by name, enter your API key and chat with Gemini, DeepSeek, Qwen, Kimi, GLM and other models. There is no address to type.

[Flatkey](https://flatkey.ai/?utm_source=sillytavern&utm_medium=plugin&utm_campaign=own_sillytavern) is an AI infrastructure platform with one API key for AI models and tools: images (Nano Banana 3, GPT Image 2.6), video (Seedance 2.5, Kling 4.0, Wan 3.0) and text (Gemini, DeepSeek, Qwen, Kimi, GLM). It is a paid service. This extension is made and maintained by Flatkey.

![Flatkey selected in SillyTavern's API Connections](picture.png)

## Requirements

- SillyTavern 1.20.0 or newer.
- A Flatkey account with credit, and an API key from [console.flatkey.ai/keys](https://console.flatkey.ai/sign-up?redirect=/keys&utm_source=sillytavern&utm_medium=plugin&utm_campaign=own_sillytavern).

## Install

1. In SillyTavern, open **Extensions > Install extension**.
2. Paste `https://github.com/flatkey-ai/SillyTavern-Flatkey` and confirm.

## Connect

1. Open **API Connections** (the plug icon) and set **API** to **Chat Completion**.
2. Under **Chat Completion Source**, pick **Flatkey** in the **Custom Providers** group.
3. Enter your API key and click **Connect**. The light turns green and says "Valid".
4. Choose a model. DeepSeek V4.1 Flash is selected at the start.

## Settings

| Setting | What it does |
| --- | --- |
| Thinking (DeepSeek models) | **Model default** lets the model think before it answers. **Off** skips that and uses fewer tokens. It works with the DeepSeek V4 models. |

## Good to know

- You pay for the tokens you use, from your Flatkey balance. There is no subscription. Models and prices: [flatkey.ai/models](https://flatkey.ai/models?utm_source=sillytavern&utm_medium=plugin&utm_campaign=own_sillytavern).
- A model's thinking counts toward SillyTavern's **Response Length**. If a reply stops early or stays empty, raise that number or set Thinking to Off.
- Flatkey's list also holds picture and video models. The extension leaves them out, because a chat can't use them.

## What is sent, and where

When you send a message, SillyTavern sends the chat, the character's description and your settings to `https://router.flatkey.ai`. That is the same data every online source gets. Nothing is sent to Flatkey before you enter a key and click Connect.

SillyTavern keeps the key on its own server. The extension never sees it, sends nothing itself and has no tracking. Flatkey's privacy policy: <https://flatkey.ai/privacy>. The links to Flatkey on this page carry campaign tags (`utm_source=sillytavern`), so we can see how many people come from here.

## Support

- Setup guide: <https://docs.flatkey.ai/guides/janitor-ai-sillytavern>
- The extension: the Issues page of this repository
- Your account, payments and models: <support@flatkey.ai>
- SillyTavern itself: the [SillyTavern issue tracker](https://github.com/SillyTavern/SillyTavern/issues)

Last checked with SillyTavern 1.20.1 on December 22, 2026.

## License

AGPL-3.0, like SillyTavern. This extension follows the [SillyTavern provider extension example](https://github.com/SillyTavern/Extension-ProviderExample).
