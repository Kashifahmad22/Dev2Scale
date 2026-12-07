# Client feedback requests

Two messages to send to clients, asking for feedback we may publish. They ask
questions only. They never suggest an answer or draft a quote for the client.

## How a reply reaches the site

1. Copy the client's words exactly. You may trim them, marking any cut with "…",
   but never reword them.
2. Get written permission for the exact text, plus the name and business as they
   will appear. A WhatsApp "yes, you can use this" counts, as long as it is a reply
   to the final text.
3. Add the entry to `src/content/testimonials.ts` with
   `permission: "granted"` and `permissionDate`.
   - Until then, the `ClientFeedback` section renders nothing.
4. Keep the screenshot of the permission message in `.evidence-private/`
   (gitignored). Do not commit it.

If a client gives a number, for example "we got 30 enquiries", it is
client-reported. Publish it only with that label, and only if they agree.

---

## 1. Ghar Beyond (website)

> Hi [name], hope the season is going well!
>
> We're adding the Ghar Beyond website to our portfolio at dev2scale.com and would
> love a few lines from you in your own words. Answer as many or as few as you like:
>
> 1. What was the main problem with how enquiries came in before the new website?
> 2. What has changed since the site went live, if anything?
>    For example: how customers find you, the questions they ask, or how complete
>    their enquiries are.
> 3. Is there a part of the site you or your customers use most, such as the trip
>    planner, the package pages or the WhatsApp button?
> 4. What was it like working with us? Is there anything we could have done better?
> 5. Would you recommend us to another business owner? If so, who would you
>    recommend us to?
>
> We will only publish what you approve, word for word, with your name and business
> as you'd like them shown. If you'd prefer we don't publish anything, that's
> completely fine. Your feedback still helps us.
>
> Thank you!

**Also ask (separately, if comfortable):**
- May we keep showing screenshots of gharbeyond.com on our site?
- Any measured numbers you're happy to share, such as monthly enquiries or the
  share of enquiries that come through the planner? We would label them
  "client-reported".

---

## 2. Patna Fashion (Meta campaign and call agent)

> Namaste [name] ji,
>
> We're publishing the Durga Puja campaign we ran for Patna Fashion as a case study
> on dev2scale.com. We'd value a few lines from you in your own words. Hindi or
> English, whichever you prefer:
>
> 1. Before the campaign, how did customers usually find the showroom during the
>    festive season?
> 2. During the campaign, what did you notice in the shop or on the phone?
>    For example: calls, walk-ins, or customers mentioning the ad.
> 3. How would you describe the sales during the campaign period, in your own words?
> 4. How did you find the AI call agent? What does it help with, and what still
>    needs a person?
> 5. What was it like working with us? Is there anything we could improve?
>
> We will only publish what you approve, word for word, with your name and shop
> name as you'd like them shown. If you'd rather we didn't publish anything, no
> problem at all.
>
> Dhanyavaad!

**Also ask (separately):**
- Confirm the Durga Puja ad spend: was it about ₹2,000? Ads Manager shows a
  different figure for the lead-test campaign; see `DEV2SCALE_EVIDENCE_INVENTORY.md`.
- May we show the two ad creatives, with the phone number hidden, and the Ads
  Manager screenshot, with the account ID hidden?
- For the call agent:
  - Is it live on the showroom number?
  - Since when?
  - What does it handle?
  - May we publish a call recording or transcript with customer details removed?
