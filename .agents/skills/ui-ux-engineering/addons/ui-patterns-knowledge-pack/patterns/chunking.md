# Chunking

## 1. Pattern identity
- **Name:** Chunking `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Comprehension `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Chunking `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
Large volumes of ungrouped information overwhelm short-term memory; grouping related items into small, familiar units makes information much easier to process and remember. `[Source]`

## 3. When to use
- Use when presenting complex or dense information that is hard to comprehend or recall in raw form. `[Source]`
- Use when specific information must be held in working memory for immediate use or later recall, especially amid competing stimuli. `[Source]`
- Use when formatting long strings of numbers or codes (such as phone numbers or card numbers) for easier reading. `[Source]`

## 4. When not to use
- Do not use chunking when raw data must be searched, scanned linearly, or analyzed as a continuous dataset. `[Source]`
- Do not cite chunking as a justification for arbitrary limits on navigation menu items, bullet points, or radio buttons; it applies to working-memory processing, not general visual simplicity. `[Source]`

## 5. Solution overview
Group related information into a small number of meaningful, visually distinct units (chunks) so users can process one unit at a time without exceeding short-term memory limits. `[Source]` Break prose into scannable paragraphs with clear headings, and auto-format structured inputs into readable groups as users type. `[Source]`

## 6. Rationale and user psychology
Short-term working memory has a strict capacity limit: George Miller (1956) estimated roughly 7 plus/minus 2 items, while later research by Nelson Cowan (2001) refined this to around 4 plus/minus 1 chunks. `[Source]` By organizing individual items into meaningful chunks (and even grouping chunks hierarchically), users can retain and comprehend far more information than they could as isolated bits. `[Source]`

## 7. Anatomy and visual structure
- **Chunk container:** Visually distinct group of related items separated by whitespace, borders, or cards. `[Source]` `[Inferred]`
- **Chunk heading:** Short, descriptive label summarizing what belongs in that group. `[Source]`
- **Formatted input groups:** Spaces or hyphens inserted automatically inside long numeric inputs (e.g., `4111 1111 1111 1111`). `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User encounters a dense set of data, instructions, or form fields. `[Source]` `[Inferred]`
2. Visual grouping and headings let the user scan and select the relevant chunk first. `[Source]`
3. For text inputs, as the user types a continuous string (such as a phone or card number), the field automatically inserts visual separators without breaking cursor editing or paste behavior. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Use consistent whitespace or subtle dividers between chunks so relationships within a group are stronger than between groups. `[Source]` `[Inferred]`
- Keep each chunk to roughly 3 to 5 related items when working-memory retention is required. `[Source]`

## 10. Copy and microcopy guidelines
- Choose headings that accurately reflect the shared theme of each chunk, because heading choices shape how readers interpret the grouped content. `[Source]`

## 11. Responsive and mobile adaptation
- Stack chunks vertically on narrow viewports while preserving clear spacing and headings between groups. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use semantic headings (`<h2>`, `<h3>`), `<fieldset>`/`<legend>` for grouped form controls, and `<ul>`/`<ol>` lists so screen-reader users perceive the same chunk structure. `[External standard]`
- Ensure auto-formatted inputs announce or handle separators cleanly without confusing screen readers or breaking copy-paste. `[Inferred]`

## 13. Edge cases and error handling
- Strip formatting spaces or hyphens before backend validation and allow users to paste unformatted strings seamlessly into auto-chunked inputs. `[Inferred]`

## 14. Performance and loading behavior
- Not stated in source. Not applicable to conceptual grouping itself; when paired with auto-formatted inputs, execute formatting synchronously in-memory without blocking keystrokes or paste events. `[Original recommendation]`

## 15. Analytics and instrumentation
- Measure form completion errors, time-on-task, and comprehension/recall scores when restructuring dense content into chunks. `[Inferred]`

## 16. Security and privacy considerations
- Not stated in source. Never auto-mask or log sensitive chunked numbers (payment cards, SSNs, tokens) in client analytics or plain-text error telemetry. `[Original recommendation]`

## 17. Anti-patterns and common mistakes
- Using Miller's Law ("7 plus/minus 2") or Cowan's "4 plus/minus 1" as a rigid rule to cap navigation menus or radio lists. `[Source]`
- Grouping unrelated items together just to reduce visual count, which harms comprehension. `[Inferred]`
- Forcing users to manually type spaces or dashes into formatted inputs instead of auto-formatting. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Group dense information into meaningful, semantically related chunks (aiming for ~3 to 5 items where memorization is needed). `[Source]`
- [ ] Separate text into short paragraphs with descriptive headings for scannability. `[Source]`
- [ ] Auto-format long numeric inputs (phone numbers, card numbers, codes) while accepting unformatted paste. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Test that users can scan, locate, and recall key details more accurately than in an unchunked layout. `[Inferred]`
- Verify keyboard editing, backspace, and paste behavior inside auto-formatted inputs. `[Inferred]`

## 20. Examples and industry usage
- Phone numbers (`555-019-2834`), credit card fields (`4242 4242 4242 4242`), and multi-section settings pages grouped by category. `[Source]` `[Inferred]`

## 21. Related patterns
- [Structured Format](structuredformat.md)
- [Forgiving Format](forgivingformat.md)
- [Reduction](reduction.md)
- [Categorization](categorization.md)

## 22. Ethical considerations
How information is chunked and titled shapes what users perceive as important. `[Source]` Avoid burying fees, risks, or unfavorable terms inside unrelated chunks or under misleading headings. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Chunking (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- William Lidwell et al., *Universal Principles of Design*, Rockport Publishers, 2003
- Nelson Cowan (2001), "The Magical Number Four in Short-Term Memory: A Reconsideration of Mental Storage Capacity", *Behavioral and Brain Sciences*
- George Miller (1956), "The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information", *The Psychological Review*, vol. 63, pp. 71-97
- Interaction Design Foundation, *Chunking*: http://www.interaction-design.org/encyclopedia/chunking.html
- Kate Moran, *Chunks and Chunking*, Nielsen Norman Group: https://www.nngroup.com/articles/chunking/
- Learning Loop, *Chunking* design technique: https://learningloop.io/plays/psychology/chunking
