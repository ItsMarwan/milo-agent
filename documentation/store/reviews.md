# Product Reviews

## Public reviews

The `/reviews` page shows approved public reviews and aggregated ratings. Reviews can include a customer’s Discord display name, avatar and badge when available.

## Item review eligibility

A customer can submit a product review if they hold a qualifying license for the item. A subscription-only license does not qualify for a permanent product review submission.

Review submission generally requires:

- A rating from 1 to 5 stars.
- A written note or review text.
- An eligible paid, granted or qualifying license.
- Sign-in to the owning account.

## Approval

A submitted item review is pending until it is approved by the store administration. Approval may publish it to the item page and public review area.

## Helpful votes

Signed-in customers can mark an approved review as helpful or not helpful. The implementation allows one vote per review per account. Public totals show counts, not voter identities.

## Patreon or commission reviews

Patreon purchases and commission experiences can have separate review or manual-link flows. A customer may need to submit a payment or Patreon reference so an administrator can connect the review to the account.

## Feedback

General feedback is submitted through `/feedback`. It is distinct from a product review and may be public or handled for moderation according to the form and approval state.

## Editing or removal

Customers should use the live account or review interface if editing or removal is available. Milo should not promise deletion or approval timing. Review moderation is controlled by the store administration.

## Error states

- “Not eligible”: the account does not have a qualifying license.
- “Pending”: review submitted but not yet approved.
- “Already voted”: this account has already recorded a vote for that review.
- “Invalid rating”: ratings must use the supported 1–5 scale.

## Review details

* **Who can review:** only someone who **owns a license** for the item (error: "You need to own this item before you can review it"). Access through a **subscription is not ownership** and does not qualify; gifted-and-unclaimed licenses don't either. One review per account per item (a second attempt says it is already submitted or awaiting approval).
* **How:** from the item's page; rating **1-5 stars** plus an optional note (up to **1,000 characters**).
* **Moderation:** every review is **checked before it goes live**: "Thanks! Your review has been submitted and is awaiting approval." The owner may refuse reviews that are abusive, spam or clearly fake.
* **Public display:** shown with your **Discord display name and avatar**. By submitting, you give the owner a perpetual, worldwide, royalty-free license to display and use it on the site and in marketing.
* **Helpful / Not helpful votes:** signed-in users, one vote per review, can change/remove their vote, **cannot vote on their own review**. Only totals are shown, never who voted. Votes that look manipulated may be ignored.
* **Ordering:** the public API lists approved reviews by helpful count, then newest.
* **Removal:** reviews stay public until you ask the owner to remove them.
* **Discord reviews:** the original reviews also live in the Discord server's reviews channel; the admin can sync them to the site.
* **Leave a review strip:** the Library and shop cards show a closable reminder strip.
* **Patreon claims** use a separate "review" workflow internally (the owner reviews the Patreon payment); a "Patreon claim approved/denied" message is sent. That is not a product review.

## Related documents

- [Assets](assets.md)
- [Library](../account/library.md)
- [Feedback](../support/contact.md)
