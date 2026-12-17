# SkySystem roadmap

## Completed foundations

- [x] Set up the repository and lesson files.
- [x] HTML practice - Create a page heading and a sample post in index.html.
- [x] CSS practice - Link style.css and try a light-blue background (#E0F2FE) with dark text.
- [x] JavaScript practice - Link script.js and make a Like button respond to clicks.
- [x] Flexbox navigation - Link Home and Latest Posts with hover and keyboard focus styles.
- [x] Review - Test the page on a narrow screen and navigate with the keyboard.
- [x] CSS Grid - Center a responsive post card and verify keyboard access and Like counts.

## Lesson 6 - DOM practice (complete)

The composer renders captions through DOM text nodes. User input never enters HTML markup.

- [x] Add a labeled caption field and a Post button.
- [x] Reject empty or whitespace-only captions with a clear message.
- [x] Create a post with `createElement()` and render its caption with `createTextNode()` so markup appears as text.
- [x] Clear the field after a successful post. Add two posts and check for duplicate IDs.
- [x] Test long captions at 360px and 1280px. Confirm the original Like button still works.

## Responsive prototype

- [x] Apply Inter, light-blue and white surfaces, Lucide icons and reduced-motion support.
- [x] Build three desktop columns, two tablet columns and mobile bottom navigation.
- [x] Add photo previews, alternative text, static photo stories, replies and credited reposts.
- [x] Add profiles, follower and following lists, hashtags, sample trends and bookmarks.
- [x] Provide a local inbox and demo conversations.
- [x] Check layout from 320px to 1440px and scan the home feed for accessibility issues.

## Next milestones

- [x] Save posts, photos, likes, replies, reposts, bookmarks and following locally. Validate saved data and fall back to samples.
- [ ] Add account authentication and server-side post and media storage for cross-device access.
- [ ] Synchronize follow relationships and calculate trends from live activity.
- [ ] Support nested reply threads and links back to original posts.
- [ ] Add timed stories with accessible pause, resume and navigation controls.
- [ ] Restrict bookmarks to their owner and deliver messages only to conversation participants.
- [ ] Test with screen readers and physical phones before release.
