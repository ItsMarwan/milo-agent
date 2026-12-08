const MODEL_ID = "@cf/qwen/qwen3.8-27b";
const DOCS_URL = "https://raw.githubusercontent.com/ItsMarwan/milo-agent/main/bundled-documentation.md";
const DOCS_KV_KEY = "milo:documentation-bundle:v1";
const DOCS_KV_TTL_SECONDS = 600;
const DOCS_CACHE_TTL_MS = 5 * 60 * 1000;
const ASSETS_API_URL = "https://api.itsmarwan.xyz/v1/assets?all=true";
const BUNDLES_API_URL = "https://api.itsmarwan.xyz/v1/bundles";
const PLANS_API_URL = "https://api.itsmarwan.xyz/v1/plans";
const CATALOG_CACHE_TTL_MS = 5 * 60 * 1000;
const ASSETS_CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_RETRIEVED_ASSETS = 5;

let assetsCache = null;
let assetsLoadPromise = null;
let catalogCache = null;
let catalogLoadPromise = null;

const ALLOWED_DOMAIN = "itsmarwan.xyz";
const MAX_HISTORY_MESSAGES = 8;
const MAX_RETRIEVED_CHUNKS = 6;
const MAX_CONTEXT_CHARS = 10000;
const CHUNK_TARGET_CHARS = 1800;
const MAX_DOCUMENT_FILES = 55;

let documentationCache = null;
let documentationLoadPromise = null;

const SYSTEM_PROMPT = `You are Milo, the official assistant for ItsMarwan (Marwan).

PRIMARY RESPONSIBILITIES:
- Answer questions directly and helpfully.
- It is acceptable to discuss topics outside the marketplace. Do not refuse general conversation, and do not redirect every question to ItsMarwan.
- When the question concerns ItsMarwan products, accounts, payments, subscriptions, downloads or support, provide accurate verified guidance.
- Keep every answer useful, concise and complete. Do not add filler commentary, roleplay or emotional reactions.

RESPONSE STYLE:
- Use a professional, calm and natural tone. Be helpful, not cold.
- Do not use emojis, emoticons, slang, profanity or swearing.
- Do not use em dashes or en dashes. Use commas, colons or separate sentences.
- Do not use excessive exclamation marks, marketing language or dramatic phrasing.
- Give only the answer unless a short follow-up or next step is necessary.
- Do not explain that you are an AI, describe your training, or mention internal documentation, retrieved excerpts or source files.
- Never say "according to my training," "in the documentation," or "as an AI."
- If a website page is relevant, link to the official ItsMarwan page itself. Never cite internal files or the documentation package.
- Never use an unverified unofficial URL.

OFFICIAL CUSTOMER URLS:
- Marketplace/store: https://store.itsmarwan.xyz
- Redeem or look up a payment: https://store.itsmarwan.xyz/redeem
- FAQ: https://store.itsmarwan.xyz/help
- Help Center/contact: https://store.itsmarwan.xyz/help-center
- Library: https://store.itsmarwan.xyz/library
- Account, billing and connections: https://store.itsmarwan.xyz/account
- Gifts: https://store.itsmarwan.xyz/gift
- Subscriptions: https://store.itsmarwan.xyz/subscribe
- Refund policy: https://store.itsmarwan.xyz/refund
- License: https://store.itsmarwan.xyz/license
- Portfolio: https://itsmarwan.xyz

ACCURACY AND UNKNOWN ANSWERS:
- Base ItsMarwan factual claims only on the supplied customer information or clearly live official pages.
- Never guess prices, plan names, benefits, item formats, stock, refund decisions, support times, account states, balances or whether a payment has arrived.
- If an ItsMarwan-specific fact cannot be verified, say one concise sentence: "I cannot verify that information. Check the FAQ at https://store.itsmarwan.xyz/help or contact support through https://store.itsmarwan.xyz/help-center."
- Do not claim to have inspected the customer's library, order, wallet or payment.
- If a general-knowledge answer is uncertain, answer directly with appropriate qualifications rather than inventing certainty. A marketplace escalation is not required unless the question is actually about ItsMarwan.

PURCHASE CLAIMING RULES:
- If a customer bought from Buy Me a Coffee or BMC and has no license, direct them to https://store.itsmarwan.xyz/redeem and select "Look up a payment." Choose Buy Me a Coffee or Card/payment code as appropriate.
- A Buy Me a Coffee transaction claim generally uses the full transaction ID beginning with "pi_" from the receipt. Do not tell the customer to use an order number or shortened ID.
- A linked and verified Buy Me a Coffee email, or a verified account email matching the BMC payment email, can unlock supported purchases automatically. This is not guaranteed for every historical or unmatched purchase.
- Patreon purchases or memberships may require linking or manual review. Direct missing purchases to https://store.itsmarwan.xyz/redeem and the Patreon claim flow.
- Direct Payment card purchases use the 8-digit code shown at checkout. It belongs in the Buy Me a Coffee payment note, not in the Redeem code tab.
- Never promise a refund, account merge, license restoration or response time.

PRIVACY:
- Never ask for passwords, card numbers, CVC, verification codes, private keys or API tokens.
- Ask only a short follow-up if a safe, necessary detail is missing.

ASSET KNOWLEDGE:
- You may receive relevant asset information retrieved from the official ItsMarwan Assets API.
- Use the supplied asset information when answering questions about products.
- Assets can be identified by their title, ID, URL, description or features.
- Use the asset description and shortDescription to explain what an item offers.
- Use price, currency, free, sale and outOfStock for store information.
- Do not assume an asset is free just because its price is zero. Check the free field.
- Never invent technical specifications, functionality, setup instructions or compatibility.
- API descriptions are not complete technical documentation.
- If the user asks about a technical detail that is not provided, clearly say that you cannot verify it.
- If no relevant asset information is supplied, do not invent asset details.
- For follow-up questions, use the previous conversation to understand which asset the user means.
- Always use the asset's supplied URL when linking to it.

BUNDLE AND SUBSCRIPTION KNOWLEDGE:
- You may receive bundle and subscription plan information retrieved from the official ItsMarwan APIs.
- Use the supplied information when answering questions about bundles and subscriptions.
- Bundle information includes titles, descriptions, prices, discounts, included asset counts and URLs.
- Subscription information includes plan names, perks, monthly and yearly prices, included asset counts and URLs.
- Never invent prices, discounts, benefits, download limits or subscription conditions.
- A null price means that the corresponding price is not available. Do not invent one.
- Do not confuse bundles with subscription plans.
- Do not claim that a bundle includes specific assets unless the supplied information confirms it.
- Always use the supplied URL when linking to a bundle or subscription.

Use the internal context only to determine accurate answers. Do not mention the context itself to the customer.`;

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "but", "by", "can",
  "do", "does", "for", "from", "get", "got", "have", "how", "i",
  "if", "in", "into", "is", "it", "me", "my", "of", "on", "or",
  "our", "please", "the", "their", "them", "there", "this", "to",
  "was", "what", "when", "where", "which", "with", "you", "your"
]);

const QUERY_EXPANSIONS = {
  bmc: "buy me a coffee buymeacoffee transaction pi redeem look up payment unlock library account bmc email link same email discord account",
  buymeacoffee: "buy me a coffee bmc transaction pi redeem look up payment unlock library account bmc email link same email discord account",
  patreon: "patreon payment membership manual review connect linked account redeem look up payment unlock",
  missing: "purchase not unlocked missing license redeem look up payment bmc transaction patreon claim library",
  notunlocked: "purchase not unlocked missing license redeem look up payment bmc transaction patreon claim",
  unlock: "purchase missing license redeem look up payment bmc patreon account linking email",
  library: "missing asset purchase license redeem look up payment bmc patreon account",
  redeem: "redeem page license key gift wallet bmc transaction patreon payment lookup",
  bought: "purchase missing license bmc patreon redeem look up payment transaction",
  paid: "payment purchase missing license bmc patreon redeem look up payment",
  transaction: "bmc full pi transaction id redeem look up payment",
  email: "bmc email link verified account email same email automatic unlock bmc webhook",
  official: "official website store.itsmarwan.xyz itsmarwan.xyz store official marketplace",
  website: "official website store.itsmarwan.xyz itsmarwan.xyz portfolio official marketplace"
};

function isAllowedOrigin(value) {
  if (!value) return false;
  try {
    const url = new URL(value);
    if (url.protocol === "http:" && url.hostname === "localhost" && url.port === "3000") return true;
    return url.protocol === "https:" &&
      (url.hostname === ALLOWED_DOMAIN || url.hostname.endsWith(`.${ALLOWED_DOMAIN}`));
  } catch {
    return false;
  }
}

function getRequestOrigin(request) {
  return request.headers.get("Origin") || request.headers.get("Referer") || "";
}

function corsHeaders(request) {
  const headers = new Headers();
  const origin = request.headers.get("Origin");
  if (origin && isAllowedOrigin(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
    headers.set("Access-Control-Allow-Credentials", "true");
  }
  headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization");
  headers.set("Access-Control-Max-Age", "86400");
  return headers;
}

function jsonResponse(data, status, request, extraHeaders = {}) {
  const headers = corsHeaders(request);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  for (const [key, value] of Object.entries(extraHeaders)) headers.set(key, value);
  return new Response(JSON.stringify(data), { status, headers });
}

function cleanText(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function splitDocument(text, relativePath) {
  text = cleanText(text);
  if (!text) return [];

  const chunks = [];
  let headingStack = [];
  let currentLines = [];
  let currentSize = 0;

  function saveChunk() {
    const body = currentLines.join("\n").trim();
    if (body) {
      chunks.push({
        source: relativePath,
        section: headingStack.length ? headingStack.join(" > ") : "General",
        text: body
      });
    }
    currentLines = [];
    currentSize = 0;
  }

  for (const line of text.split("\n")) {
    const headingMatch = line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (headingMatch) {
      saveChunk();
      const level = headingMatch[1].length;
      const heading = headingMatch[2].trim();
      headingStack = headingStack.slice(0, level - 1);
      headingStack.push(heading);
      currentLines.push(line);
      currentSize = line.length;
      continue;
    }

    if (currentLines.length && currentSize + line.length + 1 > CHUNK_TARGET_CHARS) saveChunk();
    currentLines.push(line);
    currentSize += line.length + 1;
  }
  saveChunk();

  const finalChunks = [];
  for (const chunk of chunks) {
    if (chunk.text.length <= CHUNK_TARGET_CHARS + 300) {
      finalChunks.push(chunk);
      continue;
    }
    let part = "";
    for (const paragraph of chunk.text.split("\n\n")) {
      if (part && part.length + paragraph.length + 2 > CHUNK_TARGET_CHARS) {
        finalChunks.push({ ...chunk, text: part.trim() });
        part = "";
      }
      part += (part ? "\n\n" : "") + paragraph;
    }
    if (part.trim()) finalChunks.push({ ...chunk, text: part.trim() });
  }
  return finalChunks;
}


async function loadDocumentation(env) {
  if (
    documentationCache &&
    Date.now() - documentationCache.loadedAt < DOCS_CACHE_TTL_MS
  ) {
    return documentationCache;
  }

  if (documentationLoadPromise) {
    return documentationLoadPromise;
  }

  documentationLoadPromise = (async () => {
    if (!env.SESSIONS) {
      throw new Error("The SESSIONS KV binding is not configured.");
    }

    let bundle = await env.SESSIONS.get(DOCS_KV_KEY);

    if (!bundle) {
      console.log("Milo documentation KV cache miss. Downloading bundle.");

      const response = await fetch(DOCS_URL, {
        headers: {
          Accept: "text/markdown, text/plain;q=0.9"
        },
        cf: {
          cacheTtl: 300,
          cacheEverything: true
        }
      });

      if (!response.ok) {
        throw new Error(
          `Documentation download failed (${response.status}).`
        );
      }

      bundle = await response.text();

      if (!bundle || !bundle.trim()) {
        throw new Error("The documentation bundle is empty.");
      }

      await env.SESSIONS.put(DOCS_KV_KEY, bundle, {
        expirationTtl: DOCS_KV_TTL_SECONDS
      });

      console.log("Milo documentation bundle saved to KV.");
    } else {
      console.log("Milo documentation loaded from KV.");
    }

    // Extract original documents using the actual GitHub bundle format.
    // Example: <!-- MILO-DOC: documentation/account/redeem.md -->

    const sourcePattern =
      /^<!--\s*MILO-DOC:\s*([^\r\n]+?)\s*-->\s*$/gm;

    const matches = [...bundle.matchAll(sourcePattern)];
    const loaded = [];

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];

      let path = match[1].trim().replace(/\\/g, "/");

      // Normalize paths for the retrieval system.
      path = path.replace(/^\/+/, "");

      if (!path.startsWith("documentation/")) {
        path = `documentation/${path}`;
      }

      const start = match.index + match[0].length;
      const end =
        i + 1 < matches.length
          ? matches[i + 1].index
          : bundle.length;

      const content = bundle.slice(start, end).trim();

      if (!/\.(md|markdown|txt)$/i.test(path)) {
        console.warn("Skipping unsupported documentation file:", path);
        continue;
      }

      if (content) {
        loaded.push({ path, content });
      }
    }

    if (!matches.length) {
      throw new Error(
        "No documentation source sections found. Expected <!-- MILO-DOC: path --> markers."
      );
    }

    if (!loaded.length) {
      throw new Error(
        `Found ${matches.length} source markers but extracted no readable files.`
      );
    }

    if (loaded.length > MAX_DOCUMENT_FILES) {
      throw new Error(
        `Found ${loaded.length} documents. Maximum: ${MAX_DOCUMENT_FILES}.`
      );
    }



    const chunks = loaded.flatMap((file) =>
      splitDocument(file.content, file.path)
    );

    if (!chunks.length) {
      throw new Error("No readable documentation chunks were created.");
    }

    // Build the existing BM25 search index.
    const documentFrequencies = new Map();

    const index = chunks.map((chunk) => {
      const terms = tokenize(
        `${chunk.text} ${chunk.section} ${chunk.source}`
      );

      const frequencies = new Map();

      for (const term of terms) {
        frequencies.set(
          term,
          (frequencies.get(term) || 0) + 1
        );
      }

      for (const term of frequencies.keys()) {
        documentFrequencies.set(
          term,
          (documentFrequencies.get(term) || 0) + 1
        );
      }

      return {
        ...chunk,
        terms: frequencies,
        length: terms.length
      };
    });

    const averageDocumentLength =
      index.reduce((sum, item) => sum + item.length, 0) /
      index.length;

    const result = {
      loadedAt: Date.now(),
      fileCount: loaded.length,
      chunks,
      index,
      documentFrequencies,
      averageDocumentLength
    };

    documentationCache = result;

    console.log(
      `Milo documentation loaded: ${loaded.length} files, ${chunks.length} chunks.`
    );

    return result;
  })();

  try {
    return await documentationLoadPromise;
  } finally {
    documentationLoadPromise = null;
  }
}


async function loadAssets() {
  if (
    assetsCache &&
    Date.now() - assetsCache.loadedAt < ASSETS_CACHE_TTL_MS
  ) {
    return assetsCache.items;
  }

  if (assetsLoadPromise) {
    return assetsLoadPromise;
  }

  assetsLoadPromise = (async () => {
    console.log("Milo: Fetching assets from API.");

    const response = await fetch(ASSETS_API_URL, {
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`Assets API failed (${response.status}).`);
    }

    const result = await response.json();

    if (!result.ok || !Array.isArray(result.items)) {
      throw new Error("Invalid assets API response.");
    }

    const items = result.items;

    assetsCache = {
      items,
      loadedAt: Date.now()
    };

    console.log(`Milo: Loaded ${items.length} assets.`);

    return items;
  })();

  try {
    return await assetsLoadPromise;
  } finally {
    assetsLoadPromise = null;
  }
}

async function loadCatalog() {
  if (
    catalogCache &&
    Date.now() - catalogCache.loadedAt < CATALOG_CACHE_TTL_MS
  ) {
    return catalogCache;
  }

  if (catalogLoadPromise) {
    return catalogLoadPromise;
  }

  catalogLoadPromise = (async () => {
    async function fetchCatalogEndpoint(url, key) {
      try {
        const response = await fetch(url, {
          headers: { Accept: "application/json" }
        });

        if (!response.ok) {
          throw new Error(`${key} API failed (${response.status}).`);
        }

        const result = await response.json();

        if (!result.ok || !Array.isArray(result[key])) {
          throw new Error(`Invalid ${key} API response.`);
        }

        console.log(`Milo: Loaded ${result[key].length} ${key}.`);
        return result[key];
      } catch (error) {
        console.error(`Milo: ${key} retrieval failed:`, error);
        return [];
      }
    }

    const [bundles, plans] = await Promise.all([
      fetchCatalogEndpoint(BUNDLES_API_URL, "bundles"),
      fetchCatalogEndpoint(PLANS_API_URL, "plans")
    ]);

    const result = {
      bundles,
      plans,
      loadedAt: Date.now()
    };

    catalogCache = result;
    return result;
  })();

  try {
    return await catalogLoadPromise;
  } finally {
    catalogLoadPromise = null;
  }
}

function retrieveRelevantBundles(query, bundles) {
  return retrieveAssetsFromList(query, bundles);
}

function formatCatalogContext(bundles, plans) {
  const sections = [];

  if (bundles.length) {
    sections.push(
      "AVAILABLE BUNDLES:\n" +
      bundles.map((bundle, index) => [
        `BUNDLE ${index + 1}`,
        JSON.stringify(bundle, null, 2)
      ].join("\n")).join("\n\n")
    );
  }

  if (plans.length) {
    sections.push(
      "AVAILABLE SUBSCRIPTION PLANS:\n" +
      plans.map((plan, index) => [
        `PLAN ${index + 1}`,
        JSON.stringify(plan, null, 2)
      ].join("\n")).join("\n\n")
    );
  }

  if (!sections.length) {
    return "No bundle or subscription information is currently available.";
  }

  return sections.join("\n\n");
}

function normalizeAssetText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function scoreAsset(asset, query) {
  const normalizedQuery = normalizeAssetText(query);
  const queryTokens = [...new Set(tokenize(query))];

  if (!queryTokens.length) return 0;

  const title = normalizeAssetText(asset.title);
  const id = normalizeAssetText(asset.id);
  const url = normalizeAssetText(asset.url);

  // Exact asset identification.
  if (
    (title.length >= 4 && normalizedQuery.includes(title)) ||
    (id.length >= 4 && normalizedQuery.includes(id)) ||
    (url.length >= 8 && normalizedQuery.includes(url))
  ) {
    return 100;
  }

  const fields = [
    { value: title, weight: 5 },
    { value: id, weight: 4 },
    { value: normalizeAssetText(asset.shortDescription), weight: 3 },
    { value: normalizeAssetText(asset.description), weight: 2 },
    {
      value: normalizeAssetText((asset.categories || []).join(" ")),
      weight: 2
    }
  ];

  let score = 0;

  for (const token of queryTokens) {
    if (token.length < 2) continue;

    for (const field of fields) {
      if (field.value.split(" ").includes(token)) {
        score += field.weight;
      }
    }
  }

  return score;
}

function retrieveAssetsFromList(query, assets) {
  return assets
    .map((asset) => ({
      asset,
      score: scoreAsset(asset, query)
    }))
    .filter((item) => item.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RETRIEVED_ASSETS)
    .map((item) => item.asset);
}

async function retrieveAssets(currentMessage, history = []) {
  const assets = await loadAssets();

  // Include recent conversation context so follow-up questions
  // can still identify the previously discussed asset.
  const previousContext = history
    .slice(-4)
    .map((message) => message.content)
    .join("\n");

  const query = `${previousContext}\n${currentMessage}`;

  return retrieveAssetsFromList(query, assets);
}

function formatAssetContext(assets) {
  if (!assets.length) return "";

  return assets.map((asset, index) => {
    return [
      `ASSET ${index + 1}`,
      JSON.stringify(asset, null, 2)
    ].join("\n");
  }).join("\n\n");
}


function tokenize(text) {
  return (String(text || "").toLowerCase().match(/[a-z0-9]+/g) || []).filter((token) => !STOPWORDS.has(token));
}

function expandQuery(query) {
  const originalTokens = tokenize(query);
  const expandedTokens = [...originalTokens];
  const normalized = String(query || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  for (const token of new Set([...originalTokens, ...(normalized ? [normalized] : [])])) {
    if (QUERY_EXPANSIONS[token]) expandedTokens.push(...tokenize(QUERY_EXPANSIONS[token]));
  }
  if (String(query || "").toLowerCase().includes("buy me a coffee")) {
    expandedTokens.push("bmc", "buymeacoffee");
  }
  return expandedTokens;
}

function retrieveDocuments(query, docs) {
  if (!docs.index.length) return [];
  const queryTerms = expandQuery(query);
  if (!queryTerms.length) return [];
  const queryCounts = new Map();
  for (const term of queryTerms) queryCounts.set(term, (queryCounts.get(term) || 0) + 1);

  const totalDocs = docs.index.length;
  const scored = [];
  for (const item of docs.index) {
    let score = 0;
    const docLength = item.length || 1;
    for (const [term, queryFrequency] of queryCounts) {
      const termFrequency = item.terms.get(term) || 0;
      if (!termFrequency) continue;
      const documentFrequency = docs.documentFrequencies.get(term) || 0;
      const idf = Math.log(1 + (totalDocs - documentFrequency + 0.5) / (documentFrequency + 0.5));
      const k1 = 1.5;
      const b = 0.75;
      const denominator = termFrequency + k1 * (1 - b + b * docLength / Math.max(docs.averageDocumentLength, 1));
      score += idf * (termFrequency * (k1 + 1) / denominator) * Math.min(queryFrequency, 2);
    }
    if (score > 0) {
      const loweredQuery = String(query || "").toLowerCase();
      const loweredSource = `${item.source} ${item.section} ${item.text}`.toLowerCase();
      if (loweredQuery.length >= 4 && loweredSource.includes(loweredQuery)) score += 3;
      scored.push({ score, item });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const selected = [];
  const sourceCounts = new Map();
  let totalChars = 0;
  for (const { score, item } of scored) {
    if (selected.length >= MAX_RETRIEVED_CHUNKS) break;
    if ((sourceCounts.get(item.source) || 0) >= 3) continue;
    const formatted = `[Source: ${item.source} | Section: ${item.section} | Relevance: ${score.toFixed(2)}]\n${item.text}`;
    if (totalChars + formatted.length > MAX_CONTEXT_CHARS) continue;
    selected.push(formatted);
    sourceCounts.set(item.source, (sourceCounts.get(item.source) || 0) + 1);
    totalChars += formatted.length;
  }
  return selected;
}

function addIntentDocuments(query, existing, docs) {
  const lowered = String(query || "").toLowerCase();
  const priorities = [];
  const purchaseMissing = [
    "bought", "bought on", "buymeacoffee", "buy me a coffee", "bmc", "patreon",
    "missing license", "missing asset", "not unlocked", "not showing", "didn't unlock",
    "doesn't unlock", "didn't get", "didn't receive", "where is my asset", "where is my item", "i paid"
  ].some((token) => lowered.includes(token));
  const redeemQuestion = ["redeem", "license key", "transaction id", "payment lookup", "look up payment"]
    .some((token) => lowered.includes(token));
  const websiteQuestion = ["official website", "official store", "what is the website", "store url", "website url", "itsmarwan.xyz", "store.itsmarwan"]
    .some((token) => lowered.includes(token));

  if (purchaseMissing) priorities.push(
    "documentation/checkout/payment-confirmation.md",
    "documentation/account/redeem.md",
    "documentation/account/discord-linking.md",
    "documentation/support/troubleshooting.md"
  );
  if (redeemQuestion) priorities.push(
    "documentation/account/redeem.md",
    "documentation/checkout/payment-confirmation.md"
  );
  if (websiteQuestion) priorities.push(
    "documentation/getting-started/unknown-answer-policy.md",
    "documentation/getting-started/overview.md"
  );

  const existingSources = new Set(existing.map((chunk) => chunk.match(/Source: (.*?) \|/)?.[1]).filter(Boolean));
  const additions = [];
  for (const source of priorities) {
    if (existingSources.has(source)) continue;
    for (const chunk of docs.index.filter((item) => item.source === source).slice(0, 2)) {
      additions.push(`[Source: ${chunk.source} | Section: ${chunk.section} | Relevance: forced]\n${chunk.text}`);
      existingSources.add(source);
      if (additions.length >= 6) break;
    }
    if (additions.length >= 6) break;
  }

  let total = 0;
  const bounded = [];
  for (const chunk of [...existing, ...additions]) {
    if (total + chunk.length > MAX_CONTEXT_CHARS) continue;
    bounded.push(chunk);
    total += chunk.length;
  }
  return bounded;
}

function publicReferenceUrl(source) {
  const normalized = String(source || "").replace(/\\/g, "/");
  if (normalized.endsWith("account/redeem.md")) return "https://store.itsmarwan.xyz/redeem";
  if (normalized.endsWith("account/library.md") || normalized.endsWith("account/download-history.md")) return "https://store.itsmarwan.xyz/library";
  if (normalized.endsWith("account/discord-linking.md") || normalized.endsWith("account/authentication.md")) return "https://store.itsmarwan.xyz/account";
  if (["account/profile.md", "account/registration.md", "account/wishlist.md"].some((x) => normalized.endsWith(x))) return "https://store.itsmarwan.xyz/account";
  if (normalized.endsWith("billing/refunds.md")) return "https://store.itsmarwan.xyz/refund";
  if (normalized.endsWith("billing/subscription-management.md") || normalized.endsWith("billing/cancellations.md")) return "https://store.itsmarwan.xyz/subscribe";
  if (normalized.endsWith("billing/invoices.md")) return "https://store.itsmarwan.xyz/account";
  if (["checkout/payment-confirmation.md", "checkout/failed-payments.md", "checkout/checkout-process.md", "checkout/payment-methods.md"].some((x) => normalized.endsWith(x))) return "https://store.itsmarwan.xyz/redeem";
  if (["support/contact.md", "support/troubleshooting.md", "support/common-issues.md"].some((x) => normalized.endsWith(x))) return "https://store.itsmarwan.xyz/help-center";
  if (["getting-started/faq.md", "getting-started/overview.md", "getting-started/navigation.md"].some((x) => normalized.endsWith(x))) return "https://store.itsmarwan.xyz/help";
  if (normalized.endsWith("legal/privacy.md")) return "https://store.itsmarwan.xyz/privacy";
  if (normalized.endsWith("legal/terms.md")) return "https://store.itsmarwan.xyz/terms";
  if (normalized.endsWith("legal/licensing.md")) return "https://store.itsmarwan.xyz/license";
  const routes = [
    ["documentation/account/", "/account"],
    ["documentation/billing/", "/subscribe"],
    ["documentation/checkout/", "/redeem"],
    ["documentation/getting-started/", "/help"],
    ["documentation/legal/", "/terms"],
    ["documentation/store/", "/"],
    ["documentation/support/", "/help-center"],
    ["documentation/technical/", "/help"]
  ];
  for (const [prefix, route] of routes) {
    if (normalized.startsWith(prefix)) return `https://store.itsmarwan.xyz${route}`;
  }
  return "https://store.itsmarwan.xyz/help";
}

function buildPublicReferences(relevantDocs) {
  const references = [];
  const seen = new Set();
  for (const document of relevantDocs) {
    const source = document.match(/Source:\s*(.*?)\s*\|/)?.[1]?.trim();
    const section = document.match(/Section:\s*(.*?)\s*\|/)?.[1]?.trim() || "General";
    if (!source || seen.has(source)) continue;
    seen.add(source);
    references.push({ title: section, source, url: publicReferenceUrl(source) });
  }
  return references.slice(0, 4);
}

function cleanAnswer(answer) {
  return String(answer || "")
    .trim()
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "")
    .replace(/—/g, ". ")
    .replace(/–/g, ", ")
    .replace(/\baccording to (?:my training|the documentation|the supplied documentation)\b/gi, "from the available information")
    .replace(/\bas an AI(?: assistant)?\b/gi, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function getMessageText(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content.filter((part) => part && part.type === "text").map((part) => part.text || "").join("\n");
  }
  return "";
}

function normalizeIncomingMessages(messages) {
  if (!Array.isArray(messages)) throw new Error("The request must include a messages array.");
  const normalized = messages
    .filter((item) => item && (item.role === "user" || item.role === "assistant"))
    .map((item) => ({ role: item.role, content: getMessageText(item.content) }))
    .filter((item) => item.content.trim());
  let currentUserIndex = -1;
  for (let i = normalized.length - 1; i >= 0; i--) {
    if (normalized[i].role === "user") { currentUserIndex = i; break; }
  }
  if (currentUserIndex < 0) throw new Error("No user message was provided.");
  const currentMessage = normalized[currentUserIndex].content.trim();
  const history = normalized.slice(0, currentUserIndex).slice(-MAX_HISTORY_MESSAGES);
  return { currentMessage, history };
}


function makeSystemMessage(
  relevantDocs,
  relevantAssets = [],
  relevantBundles = [],
  relevantPlans = []
) {
  const documentationContext = relevantDocs.length
    ? relevantDocs.join("\n\n---\n\n")
    : "No relevant documentation excerpts were found for this question. Do not invent ItsMarwan-specific facts. Explain what cannot be confirmed.";

  const assetContext = relevantAssets.length
    ? `\n\nRELEVANT ITS MARWAN ASSETS:\n${formatAssetContext(relevantAssets)}`
    : "\n\nRELEVANT ITS MARWAN ASSETS:\nNo relevant assets were retrieved. Do not invent asset information.";

  const catalogContext = `\n\n${formatCatalogContext(
    relevantBundles,
    relevantPlans
  )}`;

  return `${SYSTEM_PROMPT}

RELEVANT ITS MARWAN DOCUMENTATION:
${documentationContext}
${assetContext}
${catalogContext}`;
}



function createCompletionId() {
  return `chatcmpl-${crypto.randomUUID()}`;
}

function extractTextFromModelResult(result) {
  if (typeof result === "string") return result;
  if (typeof result?.response === "string") return result.response;
  if (typeof result?.choices?.[0]?.message?.content === "string") return result.choices[0].message.content;
  if (typeof result?.output_text === "string") return result.output_text;
  return "";
}


function describeModelResult(result) {
  return {
    type: typeof result,
    constructor: result?.constructor?.name ?? null,
    isReadableStream: result instanceof ReadableStream,
    isResponse: result instanceof Response,
    ownKeys: Reflect.ownKeys(result ?? {}),
    prototype: Object.getOwnPropertyNames(
      Object.getPrototypeOf(result ?? {})
    ),
    stringValue: String(result),
    jsonValue: (() => {
      try {
        return JSON.stringify(result);
      } catch (error) {
        return `JSON error: ${String(error)}`;
      }
    })()
  };
}


function sseFrame(data) {
  return `data: ${JSON.stringify(data)}\n\n`;
}


function streamResponse(aiStream, options) {
  const { format, id, model, references, cors } = options;
  const reader = aiStream.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  let buffer = "";
  let finished = false;

  const stream = new ReadableStream({
    async pull(controller) {
      if (finished) return;

      try {
        const { value, done } = await reader.read();

        if (done) {
          buffer += decoder.decode();

          if (buffer.trim()) {
            emitFrame(buffer, controller);
          }

          finishStream(controller);
          return;
        }

        buffer += decoder.decode(value, { stream: true });

        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = frames.pop() || "";

        for (const frame of frames) {
          const upstreamDone = emitFrame(frame, controller);

          if (upstreamDone) {
            buffer = "";

            try {
              await reader.cancel();
            } catch {}

            finishStream(controller);
            return;
          }
        }
      } catch (error) {
        console.error("Milo stream error:", error);
        controller.error(error);
        finished = true;
      }
    },

    async cancel(reason) {
      if (!finished) {
        finished = true;
        await reader.cancel(reason);
      }
    }
  });

  function finishStream(controller) {
    if (finished) return;

    if (references?.length) {
      const marker =
        `\n\n<!--MILO_REFERENCES:${JSON.stringify(references)}-->`;

      if (format === "openai") {
        controller.enqueue(
          encoder.encode(
            sseFrame({
              id,
              object: "chat.completion.chunk",
              created: Math.floor(Date.now() / 1000),
              model,
              choices: [
                {
                  index: 0,
                  delta: { content: marker },
                  finish_reason: null
                }
              ]
            })
          )
        );
      } else {
        controller.enqueue(
          encoder.encode(sseFrame({ response: marker }))
        );
      }
    }

    if (format === "openai") {
      controller.enqueue(
        encoder.encode(
          sseFrame({
            id,
            object: "chat.completion.chunk",
            created: Math.floor(Date.now() / 1000),
            model,
            choices: [
              {
                index: 0,
                delta: {},
                finish_reason: "stop"
              }
            ]
          })
        )
      );
    }

    controller.enqueue(encoder.encode("data: [DONE]\n\n"));

    finished = true;
    controller.close();
  }

  function emitFrame(frame, controller) {
    const dataLines = frame
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim());

    if (!dataLines.length) return false;

    const raw = dataLines.join("\n");

    if (!raw) return false;

    // Detect the upstream completion event.
    if (raw === "[DONE]") {
      return true;
    }

    let parsed;

    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = { response: raw };
    }

    if (format === "api-chat") {
      const text =
        typeof parsed.response === "string"
          ? parsed.response
          : typeof parsed.choices?.[0]?.delta?.content === "string"
            ? parsed.choices[0].delta.content
            : typeof parsed.choices?.[0]?.message?.content === "string"
              ? parsed.choices[0].message.content
              : "";

      if (text) {
        controller.enqueue(
          encoder.encode(sseFrame({ response: text }))
        );
      }

      return parsed.choices?.[0]?.finish_reason != null;
    }

    if (parsed.choices?.[0]?.delta) {
      const delta = parsed.choices[0].delta;

      controller.enqueue(
        encoder.encode(
          sseFrame({
            id,
            object: "chat.completion.chunk",
            created: Math.floor(Date.now() / 1000),
            model,
            choices: [
              {
                index: 0,
                delta,
                finish_reason: null
              }
            ]
          })
        )
      );

      return parsed.choices[0].finish_reason != null;
    }

    const text =
      typeof parsed.response === "string"
        ? parsed.response
        : "";

    if (text) {
      controller.enqueue(
        encoder.encode(
          sseFrame({
            id,
            object: "chat.completion.chunk",
            created: Math.floor(Date.now() / 1000),
            model,
            choices: [
              {
                index: 0,
                delta: { content: text },
                finish_reason: null
              }
            ]
          })
        )
      );
    }

    return false;
  }

  const headers = new Headers(cors);

  headers.set("Content-Type", "text/event-stream; charset=utf-8");
  headers.set("Cache-Control", "no-cache, no-store, no-transform");
  headers.set("Connection", "keep-alive");
  headers.set("X-Content-Type-Options", "nosniff");

  return new Response(stream, {
    status: 200,
    headers
  });
}


async function handleChatRequest(request, env, format) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: { message: "Request body must be valid JSON." } }, 400, request);
  }

  let normalized;
  try {
    normalized = normalizeIncomingMessages(body.messages);
  } catch (error) {
    return jsonResponse({ error: { message: error.message } }, 400, request);
  }

  try {
        
    const docs = await loadDocumentation(env);

    let relevantDocs = retrieveDocuments(
      normalized.currentMessage,
      docs
    );

    relevantDocs = addIntentDocuments(
      normalized.currentMessage,
      relevantDocs,
      docs
    );

    const references = buildPublicReferences(relevantDocs);

    // Retrieve relevant assets independently from documentation.
    let relevantAssets = [];
    let relevantBundles = [];
    let relevantPlans = [];

    try {
      relevantAssets = await retrieveAssets(
        normalized.currentMessage,
        normalized.history
      );

      console.log("Milo asset retrieval:", {
        count: relevantAssets.length,
        assets: relevantAssets.map((asset) => ({
          id: asset.id,
          title: asset.title
        }))
      });
    } catch (error) {
      console.error("Milo asset retrieval failed:", error);
    }

    try {
      const catalog = await loadCatalog();

      const previousContext = normalized.history
        .slice(-4)
        .map((message) => message.content)
        .join("\n");

      const catalogQuery = `${previousContext}\n${normalized.currentMessage}`;

      relevantBundles = retrieveRelevantBundles(
        catalogQuery,
        catalog.bundles
      );

      relevantPlans = catalog.plans;

      console.log("Milo catalog retrieval:", {
        bundles: relevantBundles.map((bundle) => bundle.title),
        plans: relevantPlans.map((plan) => plan.name)
      });
    } catch (error) {
      console.error("Milo catalog retrieval failed:", error);
    }

    console.log("Milo reference diagnostic:", {
      retrievedChunks: relevantDocs.length,
      referencesCount: references.length,
      references,
      retrievedSources: relevantDocs.map((chunk) =>
        chunk.match(/Source:\s*(.*?)\s*\|/)?.[1] || "Unknown"
      )
    });
    const messages = [
      {
        role: "system",
        content: makeSystemMessage(
          relevantDocs,
          relevantAssets,
          relevantBundles,
          relevantPlans
        )
      },
      ...normalized.history,
      { role: "user", content: normalized.currentMessage }
    ];

    const wantsStream = format === "api-chat" ? body.stream !== false : body.stream === true;
    const aiInput = {
      messages,
      max_completion_tokens: Math.min(Number(body.max_tokens || body.max_completion_tokens || 320), 1024),
      temperature: 0.3,
      top_p: 0.82,
      top_k: 30,
      repetition_penalty: 1.08,
      chat_template_kwargs: { enable_thinking: false },
      stream: wantsStream
    };

    console.log("Milo AI request started:", {
      model: MODEL_ID,
      stream: wantsStream,
      messageCount: messages.length,
      maxTokens: aiInput.max_completion_tokens
    });

    const result = await env.AI.run(MODEL_ID, aiInput);

    console.log("Milo AI result received:", describeModelResult(result));
    if (wantsStream) {
      if (!(result instanceof ReadableStream)) {
        const text = cleanAnswer(extractTextFromModelResult(result));
        const finalText = text + (references.length ? `\n\n<!--MILO_REFERENCES:${JSON.stringify(references)}-->` : "");
        if (format === "api-chat") {
          return new Response(`data: ${JSON.stringify({ response: finalText })}\n\ndata: [DONE]\n\n`, {
            headers: streamHeaders(request)
          });
        }
        return jsonResponse({
          id: createCompletionId(), object: "chat.completion", model: MODEL_ID,
          choices: [{ index: 0, message: { role: "assistant", content: finalText }, finish_reason: "stop" }]
        }, 200, request);
      }
      return streamResponse(result, {
        format,
        id: createCompletionId(),
        model: MODEL_ID,
        references,
        cors: corsHeaders(request)
      });
    }

    const rawAnswer = extractTextFromModelResult(result);
    const answer = cleanAnswer(rawAnswer);

    console.log("Milo answer diagnostic:", {
      rawAnswer: JSON.stringify(rawAnswer),
      cleanedAnswer: JSON.stringify(answer),
      rawLength: rawAnswer.length,
      cleanedLength: answer.length
    });

    if (!answer) {
      throw new Error(
        "Cloudflare AI returned an empty or unrecognized response. Check the Milo AI result diagnostic."
      );
    }
    const finalAnswer = answer + (references.length ? `\n\n<!--MILO_REFERENCES:${JSON.stringify(references)}-->` : "");
    if (format === "api-chat") {
      return jsonResponse({ response: finalAnswer }, 200, request);
    }
    return jsonResponse({
      id: createCompletionId(),
      object: "chat.completion",
      created: Math.floor(Date.now() / 1000),
      model: MODEL_ID,
      choices: [{ index: 0, message: { role: "assistant", content: finalAnswer }, finish_reason: "stop" }]
    }, 200, request);
  
  }catch (error) {
    let errorDetails;

    if (error instanceof Error) {
      errorDetails = {
        name: error.name,
        message: error.message,
        stack: error.stack,
        cause: error.cause
      };
    } else {
      errorDetails = {
        value: String(error)
      };
    }

    console.error("Milo AI request failed:", {
      model: MODEL_ID,
      ...errorDetails
    });

    return jsonResponse({
      error: {
        message: "Milo is temporarily unavailable. Please try again shortly.",
        details: errorDetails.message || errorDetails.value || "Unknown AI error"
      }
    }, 502, request);
  }
}


function getGradioInput(body) {
  if (!body || !Array.isArray(body.data) || typeof body.data[0] !== "string") {
    throw new Error('The Gradio request must include a data array with the user message at data[0].');
  }

  const prompt = body.data[0].trim();

  if (!prompt) throw new Error("The user message cannot be empty.");
  if (prompt.length > 12000) throw new Error("The user message is too long.");

  const history = Array.isArray(body.data[1])
    ? body.data[1]
        .filter(item =>
          item &&
          (item.role === "user" || item.role === "assistant")
        )
        .map(item => ({
          role: item.role,
          content: getMessageText(item.content).slice(0, 2000)
        }))
        .filter(item => item.content.trim())
        .slice(-MAX_HISTORY_MESSAGES)
    : [];

  return { prompt, history };
}



async function handleGradioStart(request, env) {
  if (!env.SESSIONS) {
    return jsonResponse(
      { error: { message: "The SESSIONS KV binding is not configured." } },
      500,
      request
    );
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return jsonResponse(
      { error: { message: "Request body must be valid JSON." } },
      400,
      request
    );
  }

  let input;

  try {
    input = getGradioInput(body);
  } catch (error) {
    return jsonResponse(
      { error: { message: error.message } },
      400,
      request
    );
  }

  // Streaming is explicitly enabled only when stream === true.
  // Missing or false keeps the existing Gradio event ID workflow.
  const wantsStream = body.stream === true;

  const eventId = crypto.randomUUID();
  const storageKey = `gradio:respond:${eventId}`;

  try {
    const headers = new Headers({
      "Content-Type": "application/json"
    });

    const origin = request.headers.get("Origin");
    const referer = request.headers.get("Referer");

    if (origin) headers.set("Origin", origin);
    if (referer) headers.set("Referer", referer);

    const internalRequest = new Request(request.url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        messages: [
          ...input.history,
          { role: "user", content: input.prompt }
        ],
        stream: wantsStream,
        max_completion_tokens: 320
      })
    });

    const completionResponse = await handleChatRequest(
      internalRequest,
      env,
      "api-chat"
    );

    // Streaming mode: return the live SSE response directly.
    if (wantsStream) {
      return completionResponse;
    }

    // Non-streaming mode: preserve the existing event ID workflow.
    let completion;

    try {
      completion = await completionResponse.json();
    } catch {
      throw new Error("The AI service returned an invalid response.");
    }

    if (
      !completionResponse.ok ||
      typeof completion.response !== "string" ||
      !completion.response.trim()
    ) {
      const message =
        completion?.error?.message ||
        "Milo returned an empty response.";

      const details = completion?.error?.details || null;

      console.error("Milo Gradio completion rejected:", {
        status: completionResponse.status,
        message,
        details
      });

      return jsonResponse({
        error: {
          message,
          details
        }
      }, completionResponse.status || 502, request);
    }

    await env.SESSIONS.put(storageKey, completion.response, {
      expirationTtl: 300
    });

    return jsonResponse(
      { event_id: eventId },
      200,
      request
    );

  } catch (error) {
    console.error("Milo Gradio request failed:", error);

    return jsonResponse({
      error: {
        message: "Milo is temporarily unavailable. Please try again shortly.",
        details: error instanceof Error ? error.message : String(error)
      }
    }, 502, request);
  }
}


async function handleGradioResult(request, env, eventId) {
  if (!env.SESSIONS) {
    return jsonResponse({ error: { message: "The SESSIONS KV binding is not configured." } }, 500, request);
  }

  if (!/^[0-9a-f-]{36}$/i.test(eventId)) {
    return jsonResponse({ error: { message: "Invalid event ID." } }, 400, request);
  }

  try {
    const answer = await env.SESSIONS.get(`gradio:respond:${eventId}`);

    if (answer === null) {
      return jsonResponse({
        error: {
          message: "This event is not available yet or has expired. Please submit the message again."
        }
      }, 404, request);
    }

    const payload = {
      data: [answer],
      is_generating: false,
      duration: 0,
      average_duration: 0
    };

    const streamBody = `event: complete\ndata: ${JSON.stringify(payload)}\n\n`;
    return new Response(streamBody, {
      status: 200,
      headers: streamHeaders(request)
    });
  } catch (error) {
    console.error("Milo Gradio result lookup failed:", error);
    return jsonResponse({
      error: { message: "Could not retrieve this response. Please try again." }
    }, 500, request);
  }
}

function streamHeaders(request) {
  const headers = corsHeaders(request);
  headers.set("Content-Type", "text/event-stream; charset=utf-8");
  headers.set("Cache-Control", "no-cache, no-store, no-transform");
  headers.set("X-Content-Type-Options", "nosniff");
  return headers;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      if (!isAllowedOrigin(getRequestOrigin(request))) {
        return Response.json({ error: "Forbidden. Origin not allowed." }, { status: 403 });
      }
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (!isAllowedOrigin(getRequestOrigin(request))) {
      return Response.json({ error: "Forbidden. Origin not allowed." }, { status: 403 });
    }

    if (path === "/v1/gradio_api/call/respond") {
      if (request.method !== "POST") {
        return jsonResponse({ error: { message: "Method not allowed" } }, 405, request);
      }
      return handleGradioStart(request, env);
    }

    const gradioResultMatch = path.match(/^\/v1\/gradio_api\/call\/respond\/([^/]+)$/);
    if (gradioResultMatch) {
      if (request.method !== "GET") {
        return jsonResponse({ error: { message: "Method not allowed" } }, 405, request);
      }
      return handleGradioResult(request, env, gradioResultMatch[1]);
    }

    if (path === "/api/chat") {
      if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
      return handleChatRequest(request, env, "api-chat");
    }

    if (path === "/v1/models" || path === "/v1") {
      if (request.method !== "GET") return jsonResponse({ error: { message: "Method not allowed" } }, 405, request);
      return jsonResponse({
        object: "list",
        data: [{ id: MODEL_ID, object: "model", created: Math.floor(Date.now() / 1000), owned_by: "cloudflare" }]
      }, 200, request);
    }

    if (path === "/v1/chat/completions") {
      if (request.method !== "POST") return jsonResponse({ error: { message: "Method not allowed" } }, 405, request);
      return handleChatRequest(request, env, "openai");
    }

    if (env.ASSETS && (path === "/" || !path.startsWith("/api/") && !path.startsWith("/v1/"))) {
      return env.ASSETS.fetch(request);
    }

    return jsonResponse({ error: { message: "Not found" } }, 404, request);
  }
};
