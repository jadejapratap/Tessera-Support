# Sellora documentation and support

A Next.js site with the Sellora documentation and a support form.

- Documentation: Markdown files in `content/docs`. Add or edit a file and it appears in the menu.
  Each file starts with a `title` and an `order`.
- Support page: `/support`. The form emails you the request (with the screenshot attached) and sends the
  merchant an automatic confirmation email.

## Run it on your computer

```
npm install
cp .env.example .env.local   # then fill in the email settings
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel

1. Go to vercel.com, **Add New > Project** and import this GitHub repository.
2. Framework is detected as Next.js. Leave the build settings as they are.
3. Open **Environment Variables** and add the values from `.env.example`:
   `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SUPPORT_EMAIL` (and `FROM_EMAIL` if you want).
4. Click **Deploy**.
5. Send a test request from the `/support` page and check that both emails arrive.

### Gmail settings

1. Turn on 2-step verification in your Google account.
2. Create an app password at https://myaccount.google.com/apppasswords.
3. Use that 16 letter password as `SMTP_PASS`. Use `smtp.gmail.com` and port `465`.

Any other email provider works too. Use its SMTP host, port, user and password.

## Theme Store links

- Documentation link: your Vercel URL, for example `https://tessera-support.vercel.app/docs/getting-started`
- Support form link: `https://tessera-support.vercel.app/support`

## Limits

- Attachments up to 4 MB (images, short videos or PDF).
- Spam is reduced with a hidden field. For heavy spam add a CAPTCHA or rate limit later.
