# LCS E-Menu — secure Telegram order setup

The public website must never contain Telegram bot tokens. Use a Cloudflare Worker as the private order relay.

## 1. Create a Worker
1. Sign in to Cloudflare and open **Workers & Pages**.
2. Create a Worker named `lcs-menu-orders`.
3. Replace its starter code with the contents of `order-api-worker.js`.
4. Deploy it and copy its `workers.dev` URL.

## 2. Add four Worker secrets/variables
In Worker → Settings → Variables and Secrets, add these as **Secrets** where appropriate:
- `RESTAURANT_BOT_TOKEN` — token from BotFather for `@LcsRestaurantOrder_bot`
- `RESTAURANT_CHAT_ID` — chat ID of the Restaurant seller/group
- `CAFE_BOT_TOKEN` — token from BotFather for `@LcsCofeOrder_bot`
- `CAFE_CHAT_ID` — chat ID of the Lobby Café seller/group

Do not paste bot tokens into GitHub, website JavaScript, or public chats.

## 3. Find each seller chat ID
The seller must have opened their own bot and pressed START first. For each bot, while signed in to the BotFather-created bot token owner account, open this URL in your own browser (replace TOKEN locally; never send the URL to anyone):

`https://api.telegram.org/botTOKEN/getUpdates`

Find `message` → `chat` → `id` in the newest update. That number is the seller's private chat ID. For a group, add the bot to the group, send a message in the group, then inspect `getUpdates`; group chat IDs are usually negative. Protect the token and the getUpdates URL.

If getUpdates returns no updates, send `/start` to that bot again and refresh. If a webhook was previously configured, getUpdates may not return updates until the webhook is removed.

## 4. Connect the website
Open `order.js` and replace:

`PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE`

with the deployed Worker URL. Save and upload the full `lcs_emenu` folder contents to the GitHub Pages repository.

## 5. Test before guests use it
Place one test order from the Restaurant menu and one from Lobby Café. Confirm each Telegram account receives only its department's order. Do not publish the ordering system until both tests pass.

## Important menu note
Lobby Café products/prices have been transcribed from the supplied PDF text and should be checked against the current printed menu before launch. Restaurant PDF pages are preserved; the current order interface lets guests type the dish name from those pages into the cart. The restaurant catalog can be converted into individual selectable products after the restaurant item names/prices are verified.
