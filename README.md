# SkySystem

SkySystem combines Twitter-inspired conversations with Instagram-style photo posts and stories. This HTML, CSS, and JavaScript prototype runs in a browser without a build step.

## Try it

Open [index.html](index.html) or serve this folder with `python -m http.server 8173 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:8173/).

1. Enter a caption, optionally attach a photo and describe it, then choose **Post**. The new post appears first in **For you**.
2. Try a blank caption to see the validation message. Enter `<strong>Hello</strong>` to see Lesson 6 render markup as plain text.
3. Press the heart repeatedly to increment that post's Like count. Reply, bookmark a post, or repost it to your profile.
4. Open a story, search for a hashtag, or follow a suggested profile. **Following** filters the feed to accounts you follow.

## Responsive interface

Inter typography, white cards, and a light-blue background (`#E0F2FE`) frame the feed.

| Viewport | Layout |
| --- | --- |
| Above 1050px | Left navigation, central stories, composer and feed, right sidebar with trends and suggested accounts |
| 681–1050px | Navigation and feed, with discovery in Explore. Navigation collapses to icons at 800px. |
| Up to 680px | One column with Home, Explore, Create, Messages and Profile in the bottom bar. Find bookmarks in Profile. |

Use Tab to reach the skip link and controls, and Escape to close dialogs. Motion respects the device's reduced-motion preference.

## Prototype limits

All changes live in the current tab and reset on refresh. Profiles, followers, notifications, trending counts and timestamps use sample data. Messages are local previews and never reach another person. There is no account service, database or upload server.

[Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Asset credits](assets/CREDITS.md)
