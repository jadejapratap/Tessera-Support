# Support form setup (Google Forms)

This file is for you, not for merchants. You can delete it after setup.

## 1. Create the form

Go to forms.google.com and create a form named "Tessera support request".

Add these questions, in this order:

1. **Your name** (short answer, required)
2. **Email address** (short answer, required). In Settings you can also turn on "Collect email addresses".
3. **Store URL** (short answer, required). Description: `For example your-store.myshopify.com`
4. **Theme version** (short answer). Description: `Shown in Theme settings under the theme name`
5. **Describe the problem** (paragraph, required). Description: `What did you expect and what happened?`
6. **Screenshot or screen recording** (file upload, optional)

Do not ask about budget, phone number or project type. Shopify does not allow these.

In Settings, Responses, turn on "Send responders a copy of their response" (always) if you want a basic automatic email. Or use the script below for a custom message.

Note: file upload needs the merchant to sign in with a Google account. If you want
merchants without Google accounts to attach images, use Tally (tally.so) or
Typeform instead. Both have the same fields and a file upload that works without a login.

## 2. Auto reply with your own message (optional)

1. In the form open the three dots menu, then **Script editor**.
2. Paste this and save:

```js
function onFormSubmit(e) {
  var items = e.response.getItemResponses();
  var name = items[0].getResponse();
  var email = items[1].getResponse();
  MailApp.sendEmail({
    to: email,
    subject: "We received your Tessera support request",
    body: "Hi " + name + ",\n\nThanks for contacting Tessera support. " +
      "We received your request and will reply within two business days.\n\n" +
      "In the meantime the documentation may already have your answer: " +
      "https://jadejapratap.github.io/Tessera-Support/\n\nTessera support"
  });
}
```

3. Click the clock icon (Triggers), Add Trigger: function `onFormSubmit`, event source "From form", event type "On form submit".
4. Allow the permissions when Google asks.
5. Submit a test response and check that the email arrives.

## 3. Get notified

In the form, Responses tab, click the three dots and turn on
"Get email notifications for new responses".

## 4. Publish the link

1. Click Send in the form and copy the link.
2. In `docs/support.md` replace `PASTE_YOUR_GOOGLE_FORM_LINK_HERE` with the link.
3. Use the same link as the contact form link in your Theme Store listing.
