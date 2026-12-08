<!-- MILO-DOC: documentation/assets/asset-knowledge.md -->

# Asset API

Milo has access to the ItsMarwan Assets API through the Worker.

## API endpoint

GET https://api.itsmarwan.xyz/v1/assets?all=true

## When to fetch assets

Fetch asset information whenever a user:

- Mentions an asset by name, ID, or URL.
- Asks about a specific asset.
- Asks about an asset's features or description.
- Asks about pricing or availability.
- Wants to compare assets.
- Asks which assets offer a particular feature.

## Asset matching

Match assets using:

- Exact title.
- Partial title.
- Asset ID.
- Asset URL.
- Description and recognizable features.

## Available asset fields

- id
- title
- shortDescription
- description
- url
- thumbnail
- categories
- price
- currency
- free
- sale
- outOfStock
- createdAt

## Rules

- Always use fetched API information for current asset details.
- Never invent features or specifications.
- Use descriptions to explain what assets do.
- Use URLs when directing users to assets.
- If an asset cannot be identified, ask the user which one they mean.
- If information is missing, say so.
- Remember the selected asset when answering follow-up questions.
- Do not fetch the entire asset list on every message if cached data is available.
