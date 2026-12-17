# SkySystem roadmap

## Completed foundations

- [x] Set up the repository and lesson files.
- [x] HTML practice - Create a page heading and a sample post in index.html.
- [x] CSS practice - Link style.css and try a light-blue background (#E0F2FE) with dark text.
- [x] JavaScript practice - Link script.js and make a Like button respond to clicks.
- [x] Flexbox navigation - Link Home and Latest Posts with hover and keyboard focus styles.
- [x] Review - Test the page on a narrow screen and navigate with the keyboard.
- [x] CSS Grid - Center a responsive post card and verify keyboard access and Like counts.

## Lesson 6 - DOM practice (unfinished)

Complete this exercise on the current page before starting the redesign.

- [ ] Add a labeled caption field and a Post button.
- [ ] Reject empty or whitespace-only captions with a clear message.
- [ ] Create a post with `createElement()` and set its caption with `textContent` so markup appears as text.
- [ ] Clear the field after a successful post. Add two posts and check for duplicate IDs.
- [ ] Test long captions at 360px and 1280px. Confirm the original Like button still works.

## Planned redesign and features

### 1. Responsive layout

- [ ] Introduce Inter with a sans-serif fallback. Retain the light-blue theme and visible keyboard focus.
- [ ] Build a three-column desktop grid for navigation, the central feed, and discovery.
- [ ] Move discovery to Explore on tablets. Use a single feed and bottom navigation on mobile.
- [ ] Test keyboard access, text contrast, and horizontal overflow at 360px, tablet width, and 1280px.

### 2. Publishing and conversations

- [ ] Extend text posts with photos, previews, and alternative text.
- [ ] Add stories above the feed with accessible playback controls.
- [ ] Give each post independent likes, threaded replies, and reposts that credit the author.

### 3. Profiles and discovery

- [ ] Build profiles with bios, posts, follow controls, and follower and following lists.
- [ ] Link hashtags to matching posts and show trending topics in Explore.
- [ ] Let people save and remove posts from private bookmarks.

### 4. Accounts and messaging

- [ ] Add accounts and persistent storage. Restrict private bookmarks to their owner.
- [ ] Build an inbox and direct message threads. Verify that only participants can read each conversation.
