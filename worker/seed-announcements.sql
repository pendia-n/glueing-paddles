INSERT INTO announcements (id, project_slug, title, content, created_at)
VALUES (
  'announcement-still-kinetic-2026-09-02',
  'still-kinetic',
  'Usage rules now have a clearer home',
  '# Usage-triggered billing, made legible\n\nStill Kinetic is built around one practical question: **which product interaction is worth charging for?**\n\n- Configure a metric and threshold\n- Keep each end user inside an explicit spending cap\n- Let the host product act on `allowed`, `payment_required`, or `cap_reached`\n\n> The SDK observes usage. The management layer makes the billing decision. Your product keeps control of the experience.',
  '2026-09-02T09:00:00Z'
)
ON CONFLICT(id) DO UPDATE SET
  title = excluded.title,
  content = excluded.content,
  created_at = excluded.created_at;

INSERT INTO announcements (id, project_slug, title, content, created_at)
VALUES (
  'announcement-bid-ladders-2026-09-02',
  'bid-ladders',
  'Product discovery without pretending every listing is for sale',
  '## A product can be visible before it is available\n\nBidLadders keeps two ideas separate:\n\n1. **Discovery** for products founders want people to find\n2. **Acquisition readiness** for products founders are prepared to discuss privately\n\n> A rank is a placement, not a quality certificate. A listing is a product, not a claim that an entire company is on the table.\n\nThe board is here to make evidence, interest, and private deal rooms easier to connect.',
  '2026-09-02T09:01:00Z'
)
ON CONFLICT(id) DO UPDATE SET
  title = excluded.title,
  content = excluded.content,
  created_at = excluded.created_at;

INSERT INTO announcements (id, project_slug, title, content, created_at)
VALUES (
  'announcement-fiction-hall-2026-09-02',
  'nocative',
  'A quieter hall for work that is still becoming itself',
  '# Fiction can stay private before it becomes public\n\nFiction Hall is being shaped around the author who needs room to:\n\n- keep notes, collections, and chapters together\n- decide what is free, rented, or permanently unlocked\n- recover an account without surrendering ownership of the work\n\n> The goal is not a performance feed. It is a durable room for writing, readers, and the choices between them.',
  '2026-09-02T09:02:00Z'
)
ON CONFLICT(id) DO UPDATE SET
  title = excluded.title,
  content = excluded.content,
  created_at = excluded.created_at;

INSERT INTO announcements (id, project_slug, title, content, created_at)
VALUES (
  'announcement-fable-maker-2026-09-02',
  'fable-maker',
  'Scratch first. World when it is worth remembering.',
  '## A small idea can become more than a one-off file\n\nFable Maker keeps the quick path open:\n\n`idea -> output -> review -> remix`\n\nThe next layer is more deliberate: preserve confirmed characters, places, facts, relationships, and reference assets when a creator wants to return to them.\n\n> Your world should not need to be re-explained every time.\n\nCreative Contracts are the intended checkpoint before expensive generation: what must remain, what may change, and what the maximum estimate is.',
  '2026-09-02T09:03:00Z'
)
ON CONFLICT(id) DO UPDATE SET
  title = excluded.title,
  content = excluded.content,
  created_at = excluded.created_at;

INSERT INTO announcements (id, project_slug, title, content, created_at)
VALUES (
  'announcement-story-loom-2026-09-02',
  'story-loom',
  'A chapter is ready to be revisited',
  '# Keep the glow of every chapter\n\nStory Loom is not a feed and it is not a camera-roll organizer. It is a private room for a small collection of moments.\n\n### Three ways back in\n\n- **Room wall** for seeing the chapter as a whole\n- **Orbit** for a slower return\n- **Walk inside** for a first-person visit\n\n> Looking back should not feel like another task.\n\nYour media stays private by default, and the room still has a two-dimensional path when WebGL is unavailable.',
  '2026-09-02T09:04:00Z'
)
ON CONFLICT(id) DO UPDATE SET
  title = excluded.title,
  content = excluded.content,
  created_at = excluded.created_at;

INSERT INTO announcements (id, project_slug, title, content, created_at)
VALUES (
  'announcement-hey-issac-2026-09-02',
  'hey-issac',
  'The next useful growth move should be easy to see',
  '## A calmer weekly growth rhythm\n\nheyIssac gathers the signals that usually arrive as noise and turns them into a short list:\n\n- what people can find\n- what is missing\n- what deserves attention next\n\n> Recommendations are not public changes. A founder keeps the final approval.\n\nThe aim is practical progress without requiring an enterprise marketing vocabulary or starting from zero every week.',
  '2026-09-02T09:05:00Z'
)
ON CONFLICT(id) DO UPDATE SET
  title = excluded.title,
  content = excluded.content,
  created_at = excluded.created_at;

INSERT INTO announcements (id, project_slug, title, content, created_at)
VALUES (
  'announcement-outside-docker-2026-09-02',
  'outside-docker',
  'Integrity is not the same thing as truth',
  '### Proof without centralizing the original\n\nOutsideDocker records the evidence needed to verify that something was committed, ordered, signed, and not silently changed.\n\n- Track H for human case records\n- Track M for machine-generated events\n- Signed receipts, event chains, Merkle proofs, and Polygon batch anchors\n\n> It can prove integrity and sequence. It does not claim that the underlying document, image, or event was inherently true.\n\nThat boundary is the point: suppliers retain original material while verifiers can inspect the proof scope they were given.',
  '2026-09-02T09:06:00Z'
)
ON CONFLICT(id) DO UPDATE SET
  title = excluded.title,
  content = excluded.content,
  created_at = excluded.created_at;
