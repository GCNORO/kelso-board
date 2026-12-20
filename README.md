# Kelso morning board (phone app)

Installable web app. All content is in `data.enc`, encrypted (AES-GCM, PBKDF2 key). Nothing readable is stored in this repo.

Refresh: write the new data.json, then `KELSO_KEY=... node encrypt.mjs data.json > data.enc`, commit, push. Never commit data.json or the key.
