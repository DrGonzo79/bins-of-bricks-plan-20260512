# PRD: Bins of Bricks

## Product

Bins of Bricks converts loose Lego piles into a ranked catalog of retired sets the owner can realistically rebuild, including coverage percentage, missing pieces, estimated sourcing cost, resale/display value, and adapted instructions.

## ICP

AFOL collectors, retired-set hunters, eBay/BrickLink resellers, and local-lot flippers with unsorted bulk bricks.

## Jobs to be done

- When I acquire a loose lot, tell me whether it hides valuable retired sets.
- When a set is mostly present, show me exactly which pieces are missing and where to source them.
- When exact pieces are unavailable, suggest safe substitutions and adapted build steps.
- When I want to share the find, generate a credible reveal/story with receipts.

## MVP scope

- Guided upload for 8-20 photos per bin.
- AI-assisted piece/color inventory with confidence bands.
- Matching against 10-20 launch retired sets and a core brick taxonomy.
- Buildability score with 85% unlock threshold.
- Missing-piece list, sourcing links, and estimated net value.
- Concierge review queue for low-confidence or high-value outputs.
- Static report dashboard and downloadable build packet.

## Non-goals

- Universal recognition of every Lego piece on day one.
- Full marketplace checkout custody.
- Claims of official LEGO affiliation.
- Fully automated legal use of copyrighted instruction manuals without review.

## Data model

- User: contact, plan, consent, region.
- CollectionUpload: photos, weight estimate, themes, source, status.
- DetectedPiece: part family, color, quantity estimate, confidence, bounding evidence.
- SetManifest: set number, theme, retirement date, part requirements, market value.
- MatchCandidate: coverage %, missing parts, substitution candidates, expected value, review status.
- SourceQuote: supplier, part, quantity, unit cost, shipping estimate, affiliate tag.
- BuildPacket: selected match, adapted steps, disclaimers, download state.

## Success metrics

- Qualified upload to paid report conversion: 20%+.
- Buildability hit rate: 30%+ of paid uploads produce at least one 75%+ match.
- 85%+ coverage unlock rate: 15%+ of paid uploads.
- Report NPS: 45+ among paid collectors.
- Creator-share rate: 10%+ of completed valuable finds.
