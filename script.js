const $ = (selector) => document.querySelector(selector);
const names = [
  'Alex Morgan',
  'Sofia Lee',
  'Ethan Cole',
  'Mia Chen',
  'Noah Brooks',
  'Ava Wilson',
  'Lucas Reed',
  'Zoe James',
  'Daniel Park',
  'James Lin',
  'Olivia Rose',
];
const tags = [
  'TravelPhotography',
  'WebDesign',
  'SkySystem',
  'Nature',
  'DailyInspiration',
];
const storageKey = 'skysystem.feed.v1';
const followers = new Set([2, 5, 6]);
const photo = (id) => 'assets/images/' + id + '.webp';
const handle = (id) => '@' + names[id].toLowerCase().replace(' ', '');
const samples = [
  {
    id: 2,
    time: '12m',
    text: 'A quiet morning in the Italian Dolomites. 🏔️\n#TravelPhotography #Nature',
    image: photo(11),
    alt: 'A mountain chalet by a lake in the Dolomites',
  },
  {
    id: 1,
    time: '28m',
    text: 'Chasing the first light of the day. #DailyInspiration',
    image: photo(12),
    alt: 'Sunrise over rolling hills',
  },
  {
    id: 0,
    time: '1h',
    text: 'My first social media website! #SkySystem #WebDesign',
  },
];
const nonempty = (value) =>
  typeof value === 'string' && value.trim().length > 0;
function validPost(post, sample) {
  if (
    !post ||
    !Number.isSafeInteger(post.likes) ||
    post.likes < 0 ||
    !Array.isArray(post.replies) ||
    !post.replies.every(nonempty) ||
    typeof post.saved !== 'boolean' ||
    typeof post.reposted !== 'boolean'
  )
    return false;
  if (sample) {
    return (
      Object.entries(sample).every(([key, value]) => post[key] === value) &&
      post.image === sample.image &&
      post.alt === sample.alt
    );
  }
  return (
    post.id === 0 &&
    post.time === 'Just now' &&
    nonempty(post.text) &&
    nonempty(post.alt) &&
    (post.image === null ||
      (typeof post.image === 'string' &&
        /^data:image\/(webp|png);base64,[A-Za-z0-9+/]+={0,2}$/.test(
          post.image,
        )))
  );
}

function loadFeed() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (
      Array.isArray(data?.posts) &&
      data.posts.length >= samples.length &&
      // New posts are prepended. The original samples stay at the end.
      data.posts.every((post, i) =>
        validPost(post, samples[i + samples.length - data.posts.length]),
      ) &&
      Array.isArray(data.following) &&
      data.following.every(
        (id) => Number.isInteger(id) && id > 0 && id < names.length,
      ) &&
      new Set(data.following).size === data.following.length
    )
      return data;
  } catch {
    // Invalid JSON or browser storage disabled.
  }
  return { posts: samples, following: [1, 2, 3, 4] };
}
const feed = loadFeed();
const posts = feed.posts;
const following = new Set(feed.following);

function saveFeed() {
  try {
    const snapshot = posts.map((post) => ({
      likes: 0,
      replies: [],
      saved: false,
      reposted: false,
      ...post,
    }));
    localStorage.setItem(
      storageKey,
      JSON.stringify({ posts: snapshot, following: [...following] }),
    );
  } catch {
    const warning =
      'Storage unavailable or full. New changes will be lost on refresh.';
    if (dialog.open) {
      let notice = body.querySelector('[role="alert"]');
      if (!notice) {
        notice = el('p');
        notice.setAttribute('role', 'alert');
        body.prepend(notice);
      }
      notice.textContent = warning;
    } else announce(warning);
  }
}
let mode = 'For you';
let photosOnly = false;

function el(tag, cls = '', text = '') {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  // Only bundled Lucide paths enter the SVG markup.
  svg.innerHTML = icons[name];
  return svg;
}
document
  .querySelectorAll('[data-icon]')
  .forEach((node) => node.append(icon(node.dataset.icon)));
function button(label, action, symbol, cls = '', visible = true) {
  const b = el('button', cls);
  b.type = 'button';
  b.onclick = action;
  if (symbol) b.append(icon(symbol));
  if (visible) b.append(label);
  else b.setAttribute('aria-label', label);
  return b;
}
function picture(src, alt = '', cls = 'avatar') {
  const img = el('img', cls);
  img.src = src;
  img.alt = alt;
  return img;
}
const dialog = $('dialog');
const body = $('#body');
const dismiss = () => dialog.close();
$('#close').onclick = dismiss;
function openPanel(title, ...children) {
  $('#title').textContent = title;
  body.replaceChildren(...children);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#close').focus();
}
let timer;
function announce(text) {
  clearTimeout(timer);
  $('#status').textContent = text;
  timer = setTimeout(() => ($('#status').textContent = ''), 2400);
}
function person(id, detail = handle(id)) {
  const b = button(names[id], () => profile(id), null, 'person', false);
  const info = el('span');
  const name = el('strong', '', names[id]);
  if (id === 2 || id === 9) name.append(icon('badge-check'));
  info.append(name, el('small', '', detail));
  b.removeAttribute('aria-label');
  b.append(picture(photo(id)), info);
  return b;
}
function suggestion(id) {
  const row = el('div', 'row suggestion');
  row.append(person(id));
  if (id) {
    const follow = button(
      following.has(id) ? 'Following' : 'Follow',
      () => {
        if (following.has(id)) following.delete(id);
        else following.add(id);
        saveFeed();
        follow.textContent = following.has(id) ? 'Following' : 'Follow';
        follow.setAttribute('aria-label', follow.textContent + ' ' + names[id]);
        if (dialog.open) discovery();
        render();
      },
      null,
      'follow',
    );
    follow.setAttribute('aria-label', follow.textContent + ' ' + names[id]);
    row.append(follow);
  }
  return row;
}
function profile(id) {
  const links = el('div', 'links');
  if (!id) {
    for (const [title, set] of [
      ['Followers', followers],
      ['Following', following],
    ]) {
      links.append(
        button(set.size + ' ' + title, () =>
          openPanel(title, ...Array.from(set, suggestion)),
        ),
      );
    }
    links.append(button('Bookmarks', bookmarks), button('Settings', settings));
  } else links.append(button('Message', () => conversation(id), 'mail'));
  openPanel(
    'Profile',
    suggestion(id),
    links,
    ...results(posts.filter((p) => p.id === id || (!id && p.reposted))),
  );
}
function results(list) {
  return list.length
    ? list.map(card)
    : [el('p', 'empty', 'No posts here yet.')];
}
function bookmarks() {
  openPanel('Bookmarks', ...results(posts.filter((p) => p.saved)));
}
function search(query) {
  const match = (text) => text.toLowerCase().includes(query.toLowerCase());
  const people = names.flatMap((name, id) =>
    match(name + ' ' + handle(id)) ? [suggestion(id)] : [],
  );
  openPanel(
    'Results for ' + query,
    ...people,
    ...results(posts.filter((p) => match(p.text))),
  );
}
$('#search').onsubmit = (e) => {
  e.preventDefault();
  const query = $('#search input').value.trim();
  if (query) search(query);
};
function trends(limit) {
  return tags.slice(0, limit).map((tag, i) => {
    const b = button('#' + tag, () => search('#' + tag), null, 'trend');
    b.append(
      el(
        'small',
        '',
        ['24.8K', '18.2K', '12.5K', '9,420', '6,318'][i] + ' posts',
      ),
    );
    return b;
  });
}
function explore() {
  const input = el('input');
  input.type = 'search';
  input.placeholder = 'Search people and posts';
  input.setAttribute('aria-label', input.placeholder);
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && input.value.trim()) search(input.value.trim());
  };
  openPanel('Explore', input, ...trends(5), ...[7, 8, 9, 10].map(suggestion));
  input.focus();
}
function discovery() {
  const aside = $('aside');
  aside.replaceChildren();
  for (const [title, symbol, items, action] of [
    ['Trending now', 'trending-up', trends(4), explore],
    [
      'Who to follow',
      'users-round',
      [7, 8, 9].map(suggestion),
      () =>
        openPanel(
          'Suggestions',
          ...names.slice(1).map((_, i) => suggestion(i + 1)),
        ),
    ],
  ]) {
    const box = el('section', 'card');
    const heading = el('h2', '', title);
    heading.prepend(icon(symbol));
    box.append(heading, ...items, button('Show more', action, null, 'more'));
    aside.append(box);
  }
}
const chats = new Map();
function conversation(id) {
  const form = el('form', 'row');
  const input = el('input');
  input.placeholder = 'Write a message';
  input.setAttribute('aria-label', input.placeholder);
  form.append(input, el('button', 'primary', 'Send'));
  const messages = chats.get(id) || [];
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    messages.push(input.value.trim());
    chats.set(id, messages);
    conversation(id);
  };
  openPanel(
    names[id],
    el('p', '', 'Local demo only. Messages stay in this tab.'),
    ...messages.map((text) => el('p', 'bubble', text)),
    form,
  );
  input.focus();
}
function messages() {
  openPanel(
    'Messages',
    ...names
      .slice(1)
      .map((name, i) =>
        button(name, () => conversation(i + 1), 'mail', 'option'),
      ),
  );
}
function settings() {
  openPanel(
    'Feed settings',
    button(
      photosOnly ? 'Show all posts' : 'Show photo posts only',
      () => {
        photosOnly = !photosOnly;
        dismiss();
        render();
        announce(photosOnly ? 'Showing only photos' : 'Showing all posts');
      },
      'image',
      'option',
    ),
  );
}
function notifications() {
  openPanel(
    'Notifications',
    ...Array.from(followers, (id) => person(id, 'Started following you')),
  );
}
function create() {
  dismiss();
  $('#caption').focus();
  $('#composer').scrollIntoView({ block: 'center' });
}
const account = button(
  names[0] + ' profile',
  () => profile(0),
  null,
  'account',
  false,
);
account.append(picture(photo(0)), names[0], icon('chevron-down'));
$('#account').append(
  button('Notifications', notifications, 'bell', 'bell', false),
  account,
);
for (const [name, symbol, action] of [
  [
    'Home',
    'house',
    () => {
      window.scrollTo(0, 0);
      selectFeed('For you');
    },
  ],
  ['Explore', 'compass', explore],
  ['Notifications', 'bell', notifications],
  ['Create', 'circle-plus', create],
  ['Messages', 'mail', messages],
  ['Bookmarks', 'bookmark', bookmarks],
  ['Profile', 'user-round', () => profile(0)],
  ['Settings', 'settings', settings],
]) {
  const item = button(name, action, symbol, name.toLowerCase());
  if (name === 'Home') item.setAttribute('aria-current', 'page');
  $('nav').append(item);
}
$('nav').append(button('Create post', create, 'feather', 'primary'));
const stories = $('#stories');
for (const [id, name] of names.entries()) {
  const b = button(
    id ? name.split(' ')[0] : 'Your story',
    () => {
      if (!id) return upload(true);
      openPanel(
        name,
        picture(photo(11 + (id % 3)), 'Landscape story by ' + name, 'media'),
      );
    },
    null,
    'story',
  );
  b.prepend(picture(photo(id)));
  if (!id) b.append(icon('plus'));
  stories.append(b);
}
$('#next').onclick = () => {
  if (stories.scrollLeft + stories.clientWidth >= stories.scrollWidth - 2)
    stories.scrollLeft = 0;
  else stories.scrollLeft += 240;
};
discovery();
function card(post) {
  const { id, text, image, time } = post;
  const article = el('article', 'card');
  article.setAttribute('aria-label', 'Post by ' + names[id]);
  const head = el('div', 'row');
  const save = button(
    'Bookmark',
    () => {
      post.saved = !post.saved;
      save.setAttribute('aria-pressed', post.saved);
      if ($('#title').textContent === 'Bookmarks' && dialog.open) bookmarks();
      else if (dialog.open) render();
      else announce(post.saved ? 'Post bookmarked' : 'Bookmark removed');
      saveFeed();
    },
    'bookmark',
    'save',
    false,
  );
  save.setAttribute('aria-pressed', !!post.saved);
  head.append(
    person(id, handle(id) + '  ·  ' + time),
    button(
      'Post options',
      () =>
        openPanel(
          'Post options',
          button('View profile', () => profile(id), 'user-round', 'option'),
          button(
            'Copy caption',
            async () => {
              try {
                await navigator.clipboard.writeText(text);
                dismiss();
                announce('Caption copied');
              } catch {
                openPanel('Copy caption', el('p', '', text));
              }
            },
            'message-circle',
            'option',
          ),
        ),
      'ellipsis',
      'options',
      false,
    ),
  );
  const caption = el('p', 'caption');
  for (const part of text.split(/(#[\p{L}\d_]+)/gu)) {
    if (/^#[\p{L}\d_]+$/u.test(part))
      caption.append(button(part, () => search(part), null, 'tag'));
    else caption.append(document.createTextNode(part));
  }
  article.append(head, caption);
  if (image) article.append(picture(image, post.alt, 'media'));
  const actions = el('div', 'actions');
  const count = el('span');
  count.setAttribute('aria-live', 'polite');
  post.likes ??= 0;
  function updateCount() {
    count.textContent = post.likes + (post.likes === 1 ? ' like' : ' likes');
    like.setAttribute('aria-label', 'Like, ' + count.textContent);
    like.classList.toggle('liked', post.likes > 0);
  }
  const like = button(
    'Like',
    () => {
      post.likes++;
      saveFeed();
      updateCount();
      if (dialog.open) render();
    },
    'heart',
    '',
    false,
  );
  like.append(count);
  updateCount();
  post.replies ??= [];
  const replies = el('div');
  const reply = button(
    'Reply',
    () => {
      if (replies.childElementCount) return replies.replaceChildren();
      const form = el('form', 'row');
      const input = el('input');
      input.placeholder = 'Write a reply';
      input.setAttribute('aria-label', input.placeholder);
      form.append(input, el('button', 'primary', 'Reply'));
      form.onsubmit = (e) => {
        e.preventDefault();
        if (!input.value.trim()) return;
        post.replies.push(input.value.trim());
        saveFeed();
        reply.lastChild.textContent = post.replies.length;
        reply.setAttribute('aria-label', 'Reply, ' + post.replies.length);
        form.before(el('p', 'bubble', input.value.trim()));
        input.value = '';
        if (dialog.open) render();
      };
      replies.append(...post.replies.map((t) => el('p', 'bubble', t)), form);
      input.focus();
    },
    'message-circle',
    '',
    false,
  );
  reply.append(String(post.replies.length));
  reply.setAttribute('aria-label', 'Reply, ' + post.replies.length);
  const repost = button(
    'Repost',
    () => {
      post.reposted = !post.reposted;
      repost.setAttribute('aria-pressed', post.reposted);
      if (dialog.open) render();
      else
        announce(post.reposted ? 'Reposted to your profile' : 'Repost removed');
      saveFeed();
    },
    'repeat-2',
    '',
    false,
  );
  repost.setAttribute('aria-pressed', !!post.reposted);
  actions.append(like, reply, repost, save);
  article.append(actions, replies);
  return article;
}
function render() {
  $('#feed').replaceChildren(
    ...results(
      posts.filter(
        (p) =>
          (mode === 'For you' || following.has(p.id)) &&
          (!photosOnly || p.image),
      ),
    ),
  );
}
function selectFeed(value) {
  mode = value;
  document
    .querySelectorAll('.tabs [aria-pressed]')
    .forEach((b) => b.setAttribute('aria-pressed', b.textContent === mode));
  render();
}
document
  .querySelectorAll('.tabs [aria-pressed]')
  .forEach((b) => (b.onclick = () => selectFeed(b.textContent)));
$('.tabs button:last-child').onclick = settings;
render();

const field = $('#caption');
const file = $('#file');
const attachment = $('#attachment');
let imageURL;
let storyURL;
let addingStory;
function upload(story) {
  addingStory = story;
  file.value = '';
  file.click();
}
function clearPhoto() {
  if (imageURL) URL.revokeObjectURL(imageURL);
  imageURL = null;
  attachment.replaceChildren();
}
$('#photo').onclick = () => upload(false);
file.onchange = () => {
  const image = file.files[0];
  if (!image?.type.startsWith('image/'))
    return announce('Choose an image file');
  if (addingStory) {
    if (storyURL) URL.revokeObjectURL(storyURL);
    storyURL = URL.createObjectURL(image);
    $('.story img').src = storyURL;
    $('.story').onclick = () =>
      openPanel(
        'Your story',
        picture(storyURL, 'Your story', 'media'),
        button(
          'Replace photo',
          () => {
            dismiss();
            upload(true);
          },
          'image',
          'option',
        ),
      );
    return;
  }
  clearPhoto();
  imageURL = URL.createObjectURL(image);
  const alt = el('input');
  alt.placeholder = 'Describe the photo for screen readers';
  alt.setAttribute('aria-label', alt.placeholder);
  attachment.append(
    picture(imageURL, 'Photo preview', 'media'),
    alt,
    button('Remove photo', clearPhoto, 'x'),
  );
};
function insert(value) {
  dismiss();
  field.setRangeText(value, field.selectionStart, field.selectionEnd, 'end');
  field.focus();
  field.oninput();
}
$('#emoji').onclick = () =>
  openPanel(
    'Feeling',
    ...['😊', '😍', '😎', '🥳', '🌤️', '💙', '✨', '🙌'].map((emoji) =>
      button(emoji, () => insert(emoji), null, 'emoji'),
    ),
  );
$('#place').onclick = () => {
  const input = el('input');
  input.placeholder = 'City or place';
  input.setAttribute('aria-label', input.placeholder);
  openPanel(
    'Location',
    input,
    button(
      'Add location',
      () => {
        if (input.value.trim()) insert(' 📍 ' + input.value.trim());
      },
      null,
      'primary',
    ),
  );
  input.focus();
};
field.oninput = () => {
  $('#error').textContent = '';
  field.removeAttribute('aria-invalid');
  field.style.height = 'auto';
  field.style.height = field.scrollHeight + 'px';
};
// Object URLs expire on reload. Store a bounded, rasterized copy instead.
function encodePhoto(img) {
  const scale = Math.min(
    1,
    1280 / Math.max(img.naturalWidth, img.naturalHeight),
  );
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/webp', 0.82);
}
$('#composer').onsubmit = async (event) => {
  event.preventDefault();
  const text = field.value.trim();
  if (!text) {
    $('#error').textContent = 'Write a caption before posting.';
    field.setAttribute('aria-invalid', 'true');
    field.focus();
    return;
  }
  const preview = attachment.querySelector('img');
  let image = null;
  if (preview) {
    try {
      await preview.decode();
      if (!preview.isConnected || field.value.trim() !== text) return;
      image = encodePhoto(preview);
    } catch {
      $('#error').textContent =
        'Unable to read this photo. Choose another image.';
      return;
    }
  }
  posts.unshift({
    id: 0,
    text,
    time: 'Just now',
    image,
    alt: attachment.querySelector('input')?.value.trim() || text,
  });
  clearPhoto();
  field.value = '';
  field.oninput();
  photosOnly = false;
  selectFeed('For you');
  announce('Post published');
  saveFeed();
};
