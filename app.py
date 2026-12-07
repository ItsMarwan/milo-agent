import math
import re
import json
from collections import Counter
from pathlib import Path

# Import spaces before torch for Hugging Face ZeroGPU.
import spaces
import torch
import gradio as gr
from transformers import AutoTokenizer, AutoModelForCausalLM


# ============================================================
# CONFIGURATION
# ============================================================

MODEL_ID = "Qwen/Qwen3-4B-Instruct-2507"
BASE_DIR = Path(__file__).resolve().parent
DOCUMENTATION_DIR = BASE_DIR / "documentation"

MAX_HISTORY_MESSAGES = 8
MAX_RETRIEVED_CHUNKS = 6
MAX_CONTEXT_CHARS = 10000
CHUNK_TARGET_CHARS = 1800

SYSTEM_PROMPT = """You are Milo, the official assistant for ItsMarwan (Marwan).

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

Use the internal context only to determine accurate answers. Do not mention the context itself to the customer.
"""


# ============================================================
# DOCUMENT LOADING AND CHUNKING
# ============================================================


def clean_text(text: str) -> str:
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def split_document(text: str, relative_path: str):
    """Split a Markdown/text document into heading-aware chunks."""
    text = clean_text(text)
    if not text:
        return []

    chunks = []
    heading_stack = []
    current_lines = []
    current_size = 0

    def save_chunk():
        nonlocal current_lines, current_size
        body = "\n".join(current_lines).strip()
        if body:
            section = " > ".join(heading_stack) if heading_stack else "General"
            chunks.append({
                "source": relative_path,
                "section": section,
                "text": body,
            })
        current_lines = []
        current_size = 0

    for line in text.splitlines():
        heading_match = re.match(r"^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$", line)
        if heading_match:
            save_chunk()
            level = len(heading_match.group(1))
            heading = heading_match.group(2).strip()
            heading_stack = heading_stack[: level - 1]
            heading_stack.append(heading)
            current_lines.append(line)
            current_size = len(line)
            continue

        if current_lines and current_size + len(line) + 1 > CHUNK_TARGET_CHARS:
            save_chunk()

        current_lines.append(line)
        current_size += len(line) + 1

    save_chunk()

    # Split unusually large chunks without discarding their source/section metadata.
    final_chunks = []
    for chunk in chunks:
        body = chunk["text"]
        if len(body) <= CHUNK_TARGET_CHARS + 300:
            final_chunks.append(chunk)
            continue

        paragraphs = body.split("\n\n")
        part = ""
        for paragraph in paragraphs:
            if part and len(part) + len(paragraph) + 2 > CHUNK_TARGET_CHARS:
                final_chunks.append({**chunk, "text": part.strip()})
                part = ""
            part += ("\n\n" if part else "") + paragraph
        if part.strip():
            final_chunks.append({**chunk, "text": part.strip()})

    return final_chunks


def load_documentation():
    """Recursively load supported documentation files from /documentation."""
    if not DOCUMENTATION_DIR.exists():
        print(f"WARNING: Documentation folder not found: {DOCUMENTATION_DIR}")
        return []

    supported_extensions = {".md", ".markdown", ".txt"}
    all_chunks = []
    loaded_files = 0

    for path in sorted(DOCUMENTATION_DIR.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in supported_extensions:
            continue

        try:
            content = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            content = path.read_text(encoding="utf-8-sig", errors="replace")
        except OSError as error:
            print(f"WARNING: Could not read {path}: {error}")
            continue

        relative_path = path.relative_to(BASE_DIR).as_posix()
        chunks = split_document(content, relative_path)
        if chunks:
            loaded_files += 1
            all_chunks.extend(chunks)

    print(
        f"Documentation loaded: {loaded_files} files, "
        f"{len(all_chunks)} chunks from {DOCUMENTATION_DIR}"
    )
    return all_chunks


DOCUMENT_CHUNKS = load_documentation()


# ============================================================
# LIGHTWEIGHT BM25 DOCUMENT RETRIEVAL
# No embedding model or extra package is required.
# ============================================================

TOKEN_RE = re.compile(r"[a-z0-9]+", re.IGNORECASE)
STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "but", "by", "can",
    "do", "does", "for", "from", "get", "got", "have", "how", "i",
    "if", "in", "into", "is", "it", "me", "my", "of", "on", "or",
    "our", "please", "the", "their", "them", "there", "this", "to",
    "was", "what", "when", "where", "which", "with", "you", "your",
}

QUERY_EXPANSIONS = {
    "bmc": "buy me a coffee buymeacoffee transaction pi redeem look up payment unlock library account bmc email link same email discord account",
    "buymeacoffee": "buy me a coffee bmc transaction pi redeem look up payment unlock library account bmc email link same email discord account",
    "patreon": "patreon payment membership manual review connect linked account redeem look up payment unlock",
    "missing": "purchase not unlocked missing license redeem look up payment bmc transaction patreon claim library",
    "notunlocked": "purchase not unlocked missing license redeem look up payment bmc transaction patreon claim",
    "unlock": "purchase missing license redeem look up payment bmc patreon account linking email",
    "library": "missing asset purchase license redeem look up payment bmc patreon account",
    "redeem": "redeem page license key gift wallet bmc transaction patreon payment lookup",
    "bought": "purchase missing license bmc patreon redeem look up payment transaction",
    "paid": "payment purchase missing license bmc patreon redeem look up payment",
    "transaction": "bmc full pi transaction id redeem look up payment",
    "email": "bmc email link verified account email same email automatic unlock bmc webhook",
    "official": "official website store.itsmarwan.xyz itsmarwan.xyz store official marketplace",
    "website": "official website store.itsmarwan.xyz itsmarwan.xyz portfolio official marketplace",
}


def tokenize(text: str):
    return [
        token.lower()
        for token in TOKEN_RE.findall(text or "")
        if token.lower() not in STOPWORDS
    ]


def expand_query(query: str):
    original_tokens = tokenize(query)
    expanded_tokens = list(original_tokens)
    normalized = re.sub(r"[^a-z0-9]+", "", (query or "").lower())

    for token in set(original_tokens + ([normalized] if normalized else [])):
        expansion = QUERY_EXPANSIONS.get(token)
        if expansion:
            expanded_tokens.extend(tokenize(expansion))

    # Preserve phrase matching for common spellings of Buy Me a Coffee.
    if "buy me a coffee" in (query or "").lower():
        expanded_tokens.extend(["bmc", "buymeacoffee"])

    return expanded_tokens


INDEX = []
DOCUMENT_FREQUENCIES = Counter()
AVERAGE_DOCUMENT_LENGTH = 0

for chunk in DOCUMENT_CHUNKS:
    terms = tokenize(chunk["text"] + " " + chunk["section"] + " " + chunk["source"])
    frequencies = Counter(terms)
    INDEX.append({**chunk, "terms": frequencies, "length": sum(frequencies.values())})
    DOCUMENT_FREQUENCIES.update(set(terms))

if INDEX:
    AVERAGE_DOCUMENT_LENGTH = sum(item["length"] for item in INDEX) / len(INDEX)


def retrieve_documents(query: str):
    if not INDEX:
        return []

    query_terms = expand_query(query)
    if not query_terms:
        return []

    query_counts = Counter(query_terms)
    total_docs = len(INDEX)
    scored = []

    for item in INDEX:
        score = 0.0
        doc_length = item["length"] or 1

        for term, query_frequency in query_counts.items():
            term_frequency = item["terms"].get(term, 0)
            if not term_frequency:
                continue

            document_frequency = DOCUMENT_FREQUENCIES.get(term, 0)
            inverse_document_frequency = math.log(
                1 + (total_docs - document_frequency + 0.5) / (document_frequency + 0.5)
            )
            k1 = 1.5
            b = 0.75
            denominator = term_frequency + k1 * (
                1 - b + b * doc_length / max(AVERAGE_DOCUMENT_LENGTH, 1)
            )
            score += inverse_document_frequency * (
                term_frequency * (k1 + 1) / denominator
            ) * min(query_frequency, 2)

        if score > 0:
            lowered_query = (query or "").lower()
            lowered_source = (item["source"] + " " + item["section"] + " " + item["text"]).lower()
            if len(lowered_query) >= 4 and lowered_query in lowered_source:
                score += 3.0
            scored.append((score, item))

    scored.sort(key=lambda pair: pair[0], reverse=True)

    selected = []
    source_counts = Counter()
    total_chars = 0

    for score, item in scored:
        if len(selected) >= MAX_RETRIEVED_CHUNKS:
            break
        if source_counts[item["source"]] >= 3:
            continue

        formatted = (
            f"[Source: {item['source']} | Section: {item['section']} | "
            f"Relevance: {score:.2f}]\n{item['text']}"
        )
        if total_chars + len(formatted) > MAX_CONTEXT_CHARS:
            continue

        selected.append(formatted)
        source_counts[item["source"]] += 1
        total_chars += len(formatted)

    return selected


# ============================================================
# MODEL
# ============================================================

print(f"Loading {MODEL_ID}...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_ID)
model = AutoModelForCausalLM.from_pretrained(
    MODEL_ID,
    torch_dtype=torch.bfloat16,
    low_cpu_mem_usage=True,
).to("cuda")
model.eval()
print("ItsMarwan AI loaded successfully!")


# ============================================================
# CHAT HISTORY NORMALIZATION
# ============================================================


def normalize_history(history):
    """Support Gradio message dictionaries and older tuple-style histories."""
    normalized = []

    for item in (history or [])[-MAX_HISTORY_MESSAGES:]:
        if isinstance(item, dict):
            role = item.get("role")
            content = item.get("content", "")
            if role in ("user", "assistant") and isinstance(content, str) and content.strip():
                normalized.append({"role": role, "content": content})
        elif isinstance(item, (list, tuple)) and len(item) == 2:
            user_text, assistant_text = item
            if isinstance(user_text, str) and user_text.strip():
                normalized.append({"role": "user", "content": user_text})
            if isinstance(assistant_text, str) and assistant_text.strip():
                normalized.append({"role": "assistant", "content": assistant_text})

    return normalized


# ============================================================
# RESPONSE HELPERS
# ============================================================


def add_intent_documents(query: str, existing: list[str]):
    """Force high-risk purchase questions to retrieve exact checkout/redeem material."""
    lowered = (query or '').lower()
    priorities = []

    purchase_missing = any(token in lowered for token in (
        "bought", "bought on", "buymeacoffee", "buy me a coffee", "bmc", "patreon",
        "missing license", "missing asset", "not unlocked", "not showing", "didn't unlock", "doesn't unlock",
        "didn't get", "didn't receive", "where is my asset", "where is my item", "i paid",
    ))
    redeem_question = any(token in lowered for token in (
        "redeem", "license key", "transaction id", "payment lookup", "look up payment",
    ))
    website_question = any(token in lowered for token in (
        "official website", "official store", "what is the website", "store url", "website url",
        "itsmarwan.xyz", "store.itsmarwan",
    ))

    if purchase_missing:
        priorities += [
            "documentation/checkout/payment-confirmation.md",
            "documentation/account/redeem.md",
            "documentation/account/discord-linking.md",
            "documentation/support/troubleshooting.md",
        ]
    if redeem_question:
        priorities += [
            "documentation/account/redeem.md",
            "documentation/checkout/payment-confirmation.md",
        ]
    if website_question:
        priorities += [
            "documentation/getting-started/unknown-answer-policy.md",
            "documentation/getting-started/overview.md",
        ]

    existing_sources = {
        chunk.split("Source: ", 1)[1].split(" |", 1)[0]
        for chunk in existing
        if "Source: " in chunk
    }
    additions = []

    for source in priorities:
        if source in existing_sources:
            continue
        matching = [chunk for chunk in INDEX if chunk["source"] == source]
        for chunk in matching[:2]:
            formatted = (
                f"[Source: {chunk['source']} | Section: {chunk['section']} | Relevance: forced]\n"
                f"{chunk['text']}"
            )
            additions.append(formatted)
            existing_sources.add(source)
            if len(additions) >= 6:
                break
        if len(additions) >= 6:
            break

    combined = existing + additions
    total = 0
    bounded = []
    for chunk in combined:
        if total + len(chunk) > MAX_CONTEXT_CHARS:
            continue
        bounded.append(chunk)
        total += len(chunk)
    return bounded


EMOJI_RE = re.compile(
    "["
    "\\U0001F1E6-\\U0001F1FF"
    "\\U0001F300-\\U0001FAFF"
    "\\U00002702-\\U000027B0"
    "\\U0000FE0F"
    "\\U0000200D"
    "]",
    flags=re.UNICODE,
)


def clean_answer(answer: str) -> str:
    """Apply customer-facing style rules even if a model paraphrases them imperfectly."""
    cleaned = (answer or "").strip()
    cleaned = EMOJI_RE.sub("", cleaned)
    cleaned = cleaned.replace("—", ". ").replace("–", ", ")
    cleaned = re.sub(
        r"\baccording to (?:my training|the documentation|the supplied documentation)\b",
        "from the available information",
        cleaned,
        flags=re.IGNORECASE,
    )
    cleaned = re.sub(r"\bas an AI(?: assistant)?\b", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"[ \t]{2,}", " ", cleaned)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned)
    return cleaned.strip()


# ============================================================
# GENERATE RESPONSE
# ============================================================


@spaces.GPU(duration=60)
def respond(message, history):
    if not message or not message.strip():
        raise gr.Error("Please enter a message.")

    clean_message = message.strip()
    relevant_docs = retrieve_documents(clean_message)
    relevant_docs = add_intent_documents(clean_message, relevant_docs)

    if relevant_docs:
        documentation_context = "\n\n---\n\n".join(relevant_docs)
    else:
        documentation_context = (
            "No relevant documentation excerpts were found for this question. "
            "Do not invent ItsMarwan-specific facts. Explain what cannot be confirmed."
        )

    system_content = (
        SYSTEM_PROMPT
        + "\n\nRELEVANT ITS MARWAN DOCUMENTATION:\n"
        + documentation_context
    )

    messages = [{"role": "system", "content": system_content}]
    messages.extend(normalize_history(history))
    messages.append({"role": "user", "content": clean_message})

    prompt = tokenizer.apply_chat_template(
        messages,
        tokenize=False,
        add_generation_prompt=True,
        enable_thinking=False,
    )

    inputs = tokenizer(
        prompt,
        return_tensors="pt",
        truncation=True,
        max_length=8192,
    ).to(model.device)

    with torch.inference_mode():
        outputs = model.generate(
            **inputs,
            max_new_tokens=320,
            do_sample=True,
            temperature=0.30,
            top_p=0.82,
            top_k=30,
            repetition_penalty=1.08,
            pad_token_id=tokenizer.eos_token_id,
        )

    generated_tokens = outputs[0][inputs["input_ids"].shape[1]:]
    answer = tokenizer.decode(generated_tokens, skip_special_tokens=True)
    cleaned_answer = clean_answer(answer)
    references = build_public_references(relevant_docs)
    if references:
        marker = json.dumps(references, ensure_ascii=False)
        return cleaned_answer + "\n\n<!--MILO_REFERENCES:" + marker + "-->"
    return cleaned_answer


# ============================================================
# GRADIO INTERFACE
# ============================================================

demo = gr.ChatInterface(
    fn=respond,
    title="ItsMarwan AI",
    description="General help and ItsMarwan marketplace support.",
    examples=[
        "What is ItsMarwan?",
        "Explain this concept clearly",
        "I bought an asset on Buy Me a Coffee but it is missing",
    ],
)

demo.queue(max_size=10)

# ============================================================
# PUBLIC REFERENCE LINKS
# ============================================================

REFERENCE_ROUTES = {
    "documentation/account/": "/account",
    "documentation/billing/": "/subscribe",
    "documentation/checkout/": "/redeem",
    "documentation/getting-started/": "/help",
    "documentation/legal/": "/terms",
    "documentation/store/": "/",
    "documentation/support/": "/help-center",
    "documentation/technical/": "/help",
}


def public_reference_url(source: str) -> str:
    normalized = (source or "").replace("\\", "/")

    if normalized.endswith("account/redeem.md"):
        return "https://store.itsmarwan.xyz/redeem"
    if normalized.endswith("account/library.md") or normalized.endswith("account/download-history.md"):
        return "https://store.itsmarwan.xyz/library"
    if normalized.endswith("account/discord-linking.md") or normalized.endswith("account/authentication.md"):
        return "https://store.itsmarwan.xyz/account"
    if normalized.endswith("account/profile.md") or normalized.endswith("account/registration.md") or normalized.endswith("account/wishlist.md"):
        return "https://store.itsmarwan.xyz/account"
    if normalized.endswith("billing/refunds.md"):
        return "https://store.itsmarwan.xyz/refund"
    if normalized.endswith("billing/subscription-management.md") or normalized.endswith("billing/cancellations.md"):
        return "https://store.itsmarwan.xyz/subscribe"
    if normalized.endswith("billing/invoices.md"):
        return "https://store.itsmarwan.xyz/account"
    if normalized.endswith("checkout/payment-confirmation.md") or normalized.endswith("checkout/failed-payments.md"):
        return "https://store.itsmarwan.xyz/redeem"
    if normalized.endswith("checkout/checkout-process.md") or normalized.endswith("checkout/payment-methods.md"):
        return "https://store.itsmarwan.xyz/redeem"
    if normalized.endswith("support/contact.md") or normalized.endswith("support/troubleshooting.md") or normalized.endswith("support/common-issues.md"):
        return "https://store.itsmarwan.xyz/help-center"
    if normalized.endswith("getting-started/faq.md") or normalized.endswith("getting-started/overview.md") or normalized.endswith("getting-started/navigation.md"):
        return "https://store.itsmarwan.xyz/help"
    if normalized.endswith("legal/privacy.md"):
        return "https://store.itsmarwan.xyz/privacy"
    if normalized.endswith("legal/terms.md"):
        return "https://store.itsmarwan.xyz/terms"
    if normalized.endswith("legal/licensing.md"):
        return "https://store.itsmarwan.xyz/license"

    for prefix, route in REFERENCE_ROUTES.items():
        if normalized.startswith(prefix):
            if route == "/":
                return "https://store.itsmarwan.xyz/"
            return "https://store.itsmarwan.xyz" + route

    return "https://store.itsmarwan.xyz/help"


def build_public_references(relevant_docs: list[str]) -> list[dict]:
    references = []
    seen_sources = set()

    for document in relevant_docs:
        source_match = re.search(r"Source:\s*(.*?)\s*\|", document)
        section_match = re.search(r"Section:\s*(.*?)\s*\|", document)
        if not source_match:
            continue

        source = source_match.group(1).strip()
        if source in seen_sources:
            continue
        seen_sources.add(source)

        section = section_match.group(1).strip() if section_match else "General"
        references.append({
            "title": section,
            "source": source,
            "url": public_reference_url(source),
        })

    return references[:4]


# Start after every helper used by respond() has been defined.
demo.launch()
