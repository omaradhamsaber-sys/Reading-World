// Shared UI helpers and catalog | Assigned: Abdelaziz / Abdallah
const $ = (id) => document.getElementById(id);
const questions = [
  [
    "What are your interests?",
    "Choose the topic you would most enjoy.",
    [
      "Self Development",
      "History",
      "Psychology",
      "Business",
      "Romance",
      "Adventure",
      "Science",
      "Mystery",
      "Philosophy",
    ],
  ],
  [
    "How often do you read?",
    "We will match your reading pace.",
    ["Beginner", "Intermediate", "Advanced"],
  ],
  [
    "How are you feeling today?",
    "Choose the mood that best describes you.",
    [
      "Happy",
      "Sad",
      "Excited",
      "Relaxed",
      "Romantic",
      "Curious",
      "Motivated",
      "Stressed",
      "Bored",
    ],
  ],
  [
    "Why do you want to read?",
    "Your motivation is personal; it does not affect your score.",
    [
      "To improve myself",
      "To learn something new",
      "To relax",
      "To solve a problem",
      "To escape stress",
      "To build a habit",
    ],
  ],
];
const books = [
  [
    "Atomic Habits",
    "James Clear",
    "Self Development",
    "Beginner",
    "Motivated,Stressed",
    "Small habits and practical systems for change.",
  ],
  [
    "Make Your Bed",
    "William H. McRaven",
    "Self Development",
    "Beginner",
    "Motivated,Sad",
    "Short lessons about discipline and resilience.",
  ],
  [
    "Deep Work",
    "Cal Newport",
    "Business",
    "Intermediate",
    "Motivated,Curious",
    "Strategies for focused work.",
  ],
  [
    "The Psychology of Money",
    "Morgan Housel",
    "Business",
    "Beginner",
    "Curious,Motivated",
    "Stories about behavior and financial decisions.",
  ],
  [
    "Thinking, Fast and Slow",
    "Daniel Kahneman",
    "Psychology",
    "Advanced",
    "Curious",
    "An examination of human judgment and decision-making.",
  ],
  [
    "Man’s Search for Meaning",
    "Viktor E. Frankl",
    "Psychology",
    "Intermediate",
    "Sad,Stressed,Motivated",
    "Reflections on meaning and human resilience.",
  ],
  [
    "The Little Prince",
    "Antoine de Saint-Exupéry",
    "Philosophy",
    "Beginner",
    "Sad,Relaxed,Happy",
    "A short fable about friendship and perspective.",
  ],
  [
    "Pride and Prejudice",
    "Jane Austen",
    "Romance",
    "Intermediate",
    "Romantic,Happy",
    "A classic novel of manners and relationships.",
  ],
  [
    "Persuasion",
    "Jane Austen",
    "Romance",
    "Intermediate",
    "Romantic,Relaxed",
    "A story of second chances and enduring affection.",
  ],
  [
    "The Hobbit",
    "J. R. R. Tolkien",
    "Adventure",
    "Intermediate",
    "Excited,Bored,Happy",
    "An unexpected journey through a fantastical world.",
  ],
  [
    "Around the World in Eighty Days",
    "Jules Verne",
    "Adventure",
    "Beginner",
    "Excited,Bored,Curious",
    "A race around the world filled with adventure.",
  ],
  [
    "The Adventures of Sherlock Holmes",
    "Arthur Conan Doyle",
    "Mystery",
    "Beginner",
    "Curious,Bored,Excited",
    "A collection of detective stories.",
  ],
  [
    "The Hound of the Baskervilles",
    "Arthur Conan Doyle",
    "Mystery",
    "Intermediate",
    "Bored,Curious,Excited",
    "A mysterious case on the English moor.",
  ],
  [
    "A Brief History of Time",
    "Stephen Hawking",
    "Science",
    "Advanced",
    "Curious",
    "An introduction to major questions in cosmology.",
  ],
  [
    "The Body",
    "Bill Bryson",
    "Science",
    "Intermediate",
    "Curious,Happy",
    "A tour of the human body.",
  ],
  [
    "Sapiens",
    "Yuval Noah Harari",
    "History",
    "Intermediate",
    "Curious",
    "A broad account of human history.",
  ],
  [
    "The Diary of a Young Girl",
    "Anne Frank",
    "History",
    "Intermediate",
    "Curious,Sad",
    "A historical diary of life in hiding during the Holocaust.",
  ],
  [
    "Meditations",
    "Marcus Aurelius",
    "Philosophy",
    "Advanced",
    "Relaxed,Stressed,Motivated",
    "Personal reflections on Stoic philosophy.",
  ],
  [
    "The Alchemist",
    "Paulo Coelho",
    "Adventure",
    "Beginner",
    "Motivated,Relaxed",
    "A fable about pursuing a personal dream.",
  ],
  [
    "The Happiness Project",
    "Gretchen Rubin",
    "Self Development",
    "Beginner",
    "Happy,Motivated",
    "Experiments in building everyday happiness.",
  ],
  [
    "The Gifts of Imperfection",
    "Brené Brown",
    "Psychology",
    "Beginner",
    "Stressed,Sad",
    "Reflections on self-acceptance and connection.",
  ],
  [
    "The Secret Garden",
    "Frances Hodgson Burnett",
    "Adventure",
    "Beginner",
    "Relaxed,Happy,Sad",
    "A story of friendship and renewal.",
  ],
  [
    "The Art of War",
    "Sun Tzu",
    "History",
    "Intermediate",
    "Motivated,Curious",
    "Classic reflections on strategy.",
  ],
  [
    "The Lean Startup",
    "Eric Ries",
    "Business",
    "Advanced",
    "Motivated,Curious",
    "A framework for testing and developing business ideas.",
  ],
].map((b, i) => ({
  id: i + 1,
  title: b[0],
  author: b[1],
  category: b[2],
  level: b[3],
  moods: b[4].split(","),
  description: b[5],
}));
// Expanded curated catalog; original IDs remain unchanged.
books.push(
  ...[
    [
      "The 7 Habits of Highly Effective People",
      "Stephen R. Covey",
      "Self Development",
      "Intermediate",
      "Motivated",
      "Principles for personal effectiveness.",
    ],
    [
      "Essentialism",
      "Greg McKeown",
      "Self Development",
      "Beginner",
      "Stressed,Motivated",
      "Choosing what matters most.",
    ],
    [
      "The Power of Habit",
      "Charles Duhigg",
      "Psychology",
      "Intermediate",
      "Curious,Motivated",
      "How habits form and change.",
    ],
    [
      "Quiet",
      "Susan Cain",
      "Psychology",
      "Intermediate",
      "Relaxed,Curious",
      "The strengths of introversion.",
    ],
    [
      "The Richest Man in Babylon",
      "George S. Clason",
      "Business",
      "Beginner",
      "Motivated,Curious",
      "Financial parables.",
    ],
    [
      "The Intelligent Investor",
      "Benjamin Graham",
      "Business",
      "Advanced",
      "Curious",
      "Principles of value investing.",
    ],
    [
      "Emma",
      "Jane Austen",
      "Romance",
      "Intermediate",
      "Happy,Romantic",
      "A comedy of matchmaking.",
    ],
    [
      "Jane Eyre",
      "Charlotte Brontë",
      "Romance",
      "Advanced",
      "Romantic,Curious",
      "Independence and love.",
    ],
    [
      "Little Women",
      "Louisa May Alcott",
      "Romance",
      "Intermediate",
      "Happy,Relaxed",
      "Family, growth and affection.",
    ],
    [
      "Treasure Island",
      "Robert Louis Stevenson",
      "Adventure",
      "Beginner",
      "Excited,Bored",
      "A classic pirate adventure.",
    ],
    [
      "The Call of the Wild",
      "Jack London",
      "Adventure",
      "Beginner",
      "Excited,Bored",
      "Survival in the wilderness.",
    ],
    [
      "Journey to the Center of the Earth",
      "Jules Verne",
      "Adventure",
      "Intermediate",
      "Excited,Curious",
      "An underground expedition.",
    ],
    [
      "The Moonstone",
      "Wilkie Collins",
      "Mystery",
      "Advanced",
      "Curious,Bored",
      "A missing jewel and a mystery.",
    ],
    [
      "Murder on the Orient Express",
      "Agatha Christie",
      "Mystery",
      "Intermediate",
      "Excited,Curious",
      "A detective puzzle on a train.",
    ],
    [
      "And Then There Were None",
      "Agatha Christie",
      "Mystery",
      "Intermediate",
      "Bored,Excited",
      "A suspenseful island mystery.",
    ],
    [
      "Cosmos",
      "Carl Sagan",
      "Science",
      "Intermediate",
      "Curious",
      "A journey through the universe.",
    ],
    [
      "The Selfish Gene",
      "Richard Dawkins",
      "Science",
      "Advanced",
      "Curious",
      "An account of gene-centered evolution.",
    ],
    [
      "The Gene",
      "Siddhartha Mukherjee",
      "Science",
      "Advanced",
      "Curious",
      "The history and science of heredity.",
    ],
    [
      "The Wright Brothers",
      "David McCullough",
      "History",
      "Intermediate",
      "Curious,Motivated",
      "The story of early aviation.",
    ],
    [
      "The Guns of August",
      "Barbara W. Tuchman",
      "History",
      "Advanced",
      "Curious",
      "The opening of the First World War.",
    ],
    [
      "The Histories",
      "Herodotus",
      "History",
      "Advanced",
      "Curious",
      "An ancient account of peoples and wars.",
    ],
    [
      "Letters from a Stoic",
      "Seneca",
      "Philosophy",
      "Intermediate",
      "Stressed,Relaxed",
      "Letters on practical philosophy.",
    ],
    [
      "The Republic",
      "Plato",
      "Philosophy",
      "Advanced",
      "Curious",
      "A dialogue about justice and society.",
    ],
    [
      "The Prophet",
      "Kahlil Gibran",
      "Philosophy",
      "Beginner",
      "Relaxed,Sad,Romantic",
      "Poetic reflections on life.",
    ],
  ].map((b, i) => ({
    id: i + 25,
    title: b[0],
    author: b[1],
    category: b[2],
    level: b[3],
    moods: b[4].split(","),
    description: b[5],
  })),
);
// State and persistence | Assigned: Fares Mohamed Abdo
let answers = [],
  step = 0,
  selectedBook = null,
  user = null,
  online = false,
  admin = false;
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
let favorites = load("rw-favorites", []),
  reviews = load("rw-reviews", []);
const save = () => {
  localStorage.setItem("rw-favorites", JSON.stringify(favorites));
  localStorage.setItem("rw-reviews", JSON.stringify(reviews));
};
function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

function button(text, fn, cls) {
  const n = el("button", text, cls);
  n.onclick = fn;
  return n;
}
let toastTimer;
function toast(t) {
  $("toast").textContent = t;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2400);
}

function hideIntro() {
  $("intro").classList.add("hide");
  $("intro").setAttribute("inert", "");
  setTimeout(() => ($("intro").hidden = true), 650);
}
$("skip").onclick = hideIntro;
if (
  document.body.dataset.page === "home" &&
  !sessionStorage.getItem("rw-intro") &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  sessionStorage.setItem("rw-intro", "1");
  setTimeout(hideIntro, 3900);
} else {
  $("intro").hidden = true;
  $("intro").classList.add("hide");
} // Page navigation: Abdelaziz Mohamed Abdelaziz (assigned responsibility)
const routes = {
  home: "index.html",
  browse: "library.html",
  quiz: "quiz.html",
  results: "results.html",
  favorites: "shelf.html",
  community: "community.html",
  moods: "moods.html",
  about: "about.html",
  discover: "discover.html",
  profile: "profile.html",
  admin: "admin.html",
};
const currentPage = document.body.dataset.page || "home";
function view(id) {
  if (id !== currentPage && routes[id]) {
    location.href = routes[id];
    return;
  }
  document
    .querySelectorAll(".view")
    .forEach((n) => n.classList.toggle("active", n.id === id));
  if (id === "browse") browse();
  if (id === "favorites")
    render(
      "favoritesGrid",
      books.filter((b) => favorites.includes(b.id)),
    );
  if (id === "community") community();
  if (id === "moods") renderMood();
  if (id === "profile") renderProfile();
  window.scrollTo(0, 0);
}
document
  .querySelectorAll("[data-view]")
  .forEach((n) => (n.onclick = () => view(n.dataset.view)));
document.querySelector(".brand").onclick = (e) => {
  e.preventDefault();
  view("home");
};
// Onboarding and recommendations: Omar Adham Saber (assigned responsibility)
function start() {
  answers = [];
  step = 0;
  sessionStorage.removeItem("rw-answers");
  view("quiz");
  if (currentPage === "quiz") quiz();
}
$("start").onclick = start;
$("restart").onclick = start;
function quiz() {
  const q = questions[step];
  $("step").textContent = `CHAPTER ${step + 1} / 4`;
  $("progress").style.width = `${(step + 1) * 25}%`;
  $("question").textContent = q[0];
  $("hint").textContent = q[1];
  $("choices").replaceChildren();
  q[2].forEach((x) => {
    const b = button(
      x,
      () => {
        answers[step] = x;
        quiz();
      },
      "choice" + (answers[step] === x ? " selected" : ""),
    );
    b.setAttribute("aria-pressed", String(answers[step] === x));
    $("choices").append(b);
  });
  $("back").disabled = step === 0;
  $("next").disabled = !answers[step];
  $("next").textContent = step === 3 ? "Discover my books →" : "Continue →";
}
$("back").onclick = () => {
  if (step > 0) {
    step--;
    quiz();
  }
};
$("next").onclick = () => {
  if (!answers[step]) return;
  if (step < 3) {
    step++;
    quiz();
  } else recommend();
};
function score(b) {
  return (
    (b.category === answers[0] ? 5 : 0) +
    (b.level === answers[1] ? 3 : 0) +
    (b.moods.includes(answers[2]) ? 4 : 0)
  );
}

function recommend() {
  sessionStorage.setItem("rw-answers", JSON.stringify(answers));
  if (currentPage !== "results") {
    view("results");
    return;
  }
  const ranked = [...books].sort((a, b) => score(b) - score(a));
  $("summary").textContent =
    `Your interests: ${answers[0]} · Reading level: ${answers[1]} · Mood: ${answers[2]}. Ranked by topic (5), mood (4), and level (3).`;
  render("resultsGrid", ranked.slice(0, 6), true);
  view("results");
}
function render(id, list, personal = false) {
  const grid = $(id);
  grid.replaceChildren();
  if (!list.length) {
    grid.append(
      el("p", "No books yet. Explore the library to find your next read."),
    );
    return;
  }
  list.forEach((b) => {
    const c = el("article", undefined, "card");
    c.append(
      cover(b),
      el("span", `${b.category} · ${b.level}`, "tag"),
      el("h3", b.title),
      el("p", b.author),
      el("p", b.description),
    );
    if (personal) {
      const matches = [
        b.category === answers[0] ? "interest" : "",
        b.level === answers[1] ? "reading level" : "",
        b.moods.includes(answers[2]) ? "mood" : "",
      ].filter(Boolean);
      c.append(
        el(
          "p",
          matches.length
            ? `Matches your ${matches.join(", ")}.`
            : "An alternative to explore.",
          "tag",
        ),
      );
    }
    const a = el("div", undefined, "actions");
    a.append(
      button("Details", () => details(b)),
      button(favorites.includes(b.id) ? "♥ Saved" : "♡ Save", async () => {
        await toggle(b.id);
        render(
          id,
          id === "favoritesGrid"
            ? books.filter((x) => favorites.includes(x.id))
            : list,
          personal,
        );
      }),
    );
    c.append(a);
    grid.append(c);
  });
}

function browse() {
  const q = $("search").value.trim().toLowerCase();
  const list = books.filter(
    (b) =>
      [b.title, b.author, b.category, ...b.moods]
        .join(" ")
        .toLowerCase()
        .includes(q) &&
      (!$("genreFilter").value || b.category === $("genreFilter").value) &&
      (!$("levelFilter").value || b.level === $("levelFilter").value),
  );
  $("catalogCount").textContent = list.length + " books";
  render("browseGrid", list);
}
$("search").oninput = browse;
async function toggle(id) {
  if (user) {
    try {
      const r = await api("favorite", { book_id: id });
      favorites = r.favorites;
    } catch (e) {
      toast(e.message);
      return;
    }
  } else {
    favorites = favorites.includes(id)
      ? favorites.filter((x) => x !== id)
      : [...favorites, id];
    save();
  }
  toast(
    favorites.includes(id) ? "Saved to your shelf" : "Removed from your shelf",
  );
}

function reviewNode(r) {
  const n = el("article", undefined, "review");
  n.append(
    el("strong", `${r.name} · ${"★".repeat(Number(r.rating))}`),
    el("p", r.comment),
  );
  return n;
}

function community() {
  const g = $("communityGrid");
  g.replaceChildren();
  if (!reviews.length)
    g.append(el("p", "No reviews yet. Be the first to share your thoughts."));
  reviews.forEach((r) => {
    const n = reviewNode(r);
    n.prepend(
      el("h3", books.find((b) => b.id === Number(r.book_id))?.title || "Book"),
    );
    g.append(n);
  });
}

function details(b) {
  selectedBook = b;
  const d = $("detailBody");
  d.replaceChildren(
    el("h2", b.title),
    el("p", b.author),
    el("p", b.description),
    el("p", `Mood: ${b.moods.join(", ")} · ${b.level}`),
    button(
      "Find editions on Open Library ↗",
      () =>
        window.open(
          "https://openlibrary.org/search?q=" +
            encodeURIComponent(b.title + " " + b.author),
          "_blank",
          "noopener,noreferrer",
        ),
      "secondary",
    ),
  );
  showReviews();
  $("details").showModal();
}

function showReviews() {
  $("bookReviews").replaceChildren(
    ...reviews
      .filter((r) => Number(r.book_id) === selectedBook.id)
      .map(reviewNode),
  );
}
document
  .querySelectorAll("dialog .close")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
$("reviewForm").onsubmit = async (e) => {
  e.preventDefault();
  const r = {
    book_id: selectedBook.id,
    rating: Number($("rating").value),
    comment: $("comment").value.trim(),
    name: user?.name || "Local reader",
  };
  if (!r.comment) return;
  if (online) {
    if (!user) {
      toast("Sign in to publish a community review.");
      return;
    }
    try {
      reviews = (await api("review", r)).reviews;
    } catch (e) {
      toast(e.message);
      return;
    }
  } else {
    reviews.unshift(r);
    save();
  }
  $("comment").value = "";
  showReviews();
  toast("Review posted");
  if ($("community").classList.contains("active")) community();
};
$("shareShelf").onclick = async () => {
  const s = books
    .filter((b) => favorites.includes(b.id))
    .map((b) => `${b.title} — ${b.author}`)
    .join("\n");
  if (!s) {
    toast("Your shelf is empty");
    return;
  }
  try {
    await navigator.clipboard.writeText("My Reading World shelf\n" + s);
    toast("Reading list copied");
  } catch {
    toast("Clipboard unavailable in this browser");
  }
};
// PHP communication and failure handling | Assigned: Fares Mohamed Abdo
async function api(action, data) {
  let response;
  try {
    response = await fetch("api.php?action=" + encodeURIComponent(action), {
      method: data ? "POST" : "GET",
      headers: { "Content-Type": "application/json" },
      body: data ? JSON.stringify(data) : undefined,
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
  } catch (error) {
    throw Error(
      "Connection unavailable. Check Apache and MySQL, then try again.",
    );
  }
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw Error("Invalid server response. Open the project through localhost.");
  }
  if (!response.ok) throw Error(payload.error || "Server unavailable");
  return payload;
}

function accountUI() {
  $("adminNav").hidden = !admin;
  if (currentPage === "admin") renderAdmin();
  if (currentPage === "profile") renderProfile();
  $("account").textContent = user ? `${user.name} · Sign out` : "Sign in";
  $("mode").textContent = online
    ? " · Connected community"
    : " · Local demo mode";
}
$("account").onclick = async () => {
  if (user) {
    try {
      await api("logout", {});
      user = null;
      admin = false;
      favorites = load("rw-favorites", []);
      accountUI();
      view("home");
    } catch (e) {
      toast(e.message);
    }
  } else {
    $("authMessage").textContent = online
      ? ""
      : "Account features require PHP and MySQL. Other features work locally.";
    $("auth").showModal();
  }
};
$("authForm").onsubmit = async (e) => {
  e.preventDefault();
  if (e.currentTarget.dataset.busy) return;
  if (!online) {
    $("authMessage").textContent = "Connect the database first (see README).";
    return;
  }
  const form = e.currentTarget;
  form.dataset.busy = "1";
  const submitters = [...form.querySelectorAll("button")];
  submitters.forEach((b) => (b.disabled = true));
  $("authMessage").textContent = "Please wait…";
  try {
    const x = await api(e.submitter.value, {
      name: $("name").value,
      email: $("email").value,
      password: $("password").value,
    });
    user = x.user;
    favorites = x.favorites;
    admin = !!(await api("state")).admin;
    accountUI();
    $("authForm").reset();
    $("auth").close();
    toast("Welcome, " + user.name);
    view("home");
  } catch (e) {
    $("authMessage").textContent = e.message;
  } finally {
    delete form.dataset.busy;
    submitters.forEach((b) => (b.disabled = false));
  }
};
api("state")
  .then((x) => {
    online = true;
    user = x.user;
    admin = !!x.admin;
    reviews = x.reviews;
    if (user) favorites = x.favorites;
    accountUI();
    if ($("community").classList.contains("active")) community();
    if (currentPage === "favorites") view("favorites");
    if (currentPage === "profile") renderProfile();
    if (currentPage === "browse") browse();
    if (currentPage === "moods") renderMood();
    if (currentPage === "results" && answers.length === 4) recommend();
  })
  .catch(() => accountUI());
accountUI();

// Mood shelves and local book catalog: Abdallah Sameh Elkholy (assigned responsibility)
function renderMood() {
  const mood = $("moodFilter").value;
  render(
    "moodGrid",
    books.filter((b) => b.moods.includes(mood)),
  );
}
$("moodFilter").onchange = renderMood;
// Profile and personal shelf: Fares Mohamed Abdo (assigned responsibility)
function renderProfile() {
  $("profileStatus").textContent = user
    ? "Signed in as " + user.name
    : "Guest reader — sign in to sync your shelf.";
  $("profileCount").textContent = favorites.length + " saved books";
}
$("profileLogin").onclick = () => $("account").click();
// External catalog search; results are not local community records.
let externalPage = 1,
  externalQuery = "",
  busy = false,
  lastRequest = 0;
async function externalSearch(page) {
  if (busy) return;
  const q = $("externalQuery").value.trim();
  if (!q) return;
  if (q !== externalQuery) page = 1;
  if (Date.now() - lastRequest < 1100) {
    $("externalStatus").textContent = "Please try again in a moment.";
    return;
  }
  lastRequest = Date.now();
  busy = true;
  externalQuery = q;
  $("externalStatus").textContent = "Searching Open Library…";
  $("externalGrid").setAttribute("aria-busy", "true");
  $("externalNext").disabled = true;
  $("externalPrev").disabled = true;
  try {
    const params = new URLSearchParams({
      q,
      fields: "key,title,author_name,cover_i,first_publish_year",
      page: String(page),
      limit: "20",
    });
    const response = await fetch(
      "https://openlibrary.org/search.json?" + params,
      { signal: AbortSignal.timeout(12000) },
    );
    if (!response.ok) throw Error("Search unavailable");
    const data = await response.json();
    externalPage = page;
    $("externalGrid").replaceChildren();
    if (!(data.docs || []).length)
      $("externalGrid").append(
        el("p", "No matching books. Try a different title or author."),
      );
    for (const b of data.docs || []) {
      const card = el("article", undefined, "card");
      const art = el("div", b.title || "Untitled", "cover-art");
      card.append(art);
      if (Number.isInteger(b.cover_i) && b.cover_i > 0) {
        const img = el("img");
        img.className = "real-cover";
        img.alt = "Cover of " + (b.title || "book");
        img.loading = "lazy";
        img.src =
          "https://covers.openlibrary.org/b/id/" +
          b.cover_i +
          "-M.jpg?default=false";
        img.onerror = () => img.remove();
        art.append(img);
      }
      card.append(
        el("h3", b.title || "Untitled"),
        el("p", (b.author_name || []).join(", ") || "Unknown author"),
        el(
          "p",
          b.first_publish_year ? "First published " + b.first_publish_year : "",
        ),
      );
      if (/^\/works\/OL\d+W$/.test(b.key || "")) {
        const link = el(
          "a",
          "View book on Open Library",
          "secondary external-link",
        );
        link.href = "https://openlibrary.org" + b.key;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.append(link);
      }
      $("externalGrid").append(card);
    }
    const total = Number(data.numFound ?? data.num_found ?? 0);
    $("externalStatus").textContent =
      total.toLocaleString() + " matches · Page " + page;
    $("externalPrev").disabled = page <= 1;
    $("externalNext").disabled = page * 20 >= total;
  } catch (e) {
    $("externalStatus").textContent =
      "Online catalog unavailable. Your 48 curated books are still available in Explore.";
  } finally {
    busy = false;
    $("externalGrid").removeAttribute("aria-busy");
  }
}
$("externalForm").onsubmit = (e) => {
  e.preventDefault();
  externalSearch(1);
};
$("externalPrev").onclick = () => externalSearch(Math.max(1, externalPage - 1));
$("externalNext").onclick = () => externalSearch(externalPage + 1);

// Catalog filtering and cover presentation | Abdallah Sameh Elkholy
const isbn = {
  1: "9780735211292",
  2: "9781455570249",
  3: "9781455586691",
  4: "9780857197689",
  5: "9780374533557",
  8: "9780141439518",
  10: "9780547928227",
  16: "9780062316097",
  25: "9781982137274",
  27: "9780812981605",
  28: "9780307352156",
  6: "9780807014295",
  7: "9780156012195",
  9: "9780141439686",
  11: "9780140449068",
  12: "9780140437713",
  13: "9780140437867",
  14: "9780553380163",
  15: "9780804172721",
  17: "9780553296983",
  18: "9780812968255",
  19: "9780062315007",
  20: "9780061583261",
  21: "9781592858491",
  22: "9780141321066",
  23: "9781590302255",
  24: "9780307887894",
  26: "9780804137386",
  29: "9780451205360",
  30: "9780060555665",
  31: "9780141439587",
  32: "9780141441146",
  33: "9780147514011",
  34: "9780141321004",
  35: "9780141321059",
  36: "9780141441979",
  37: "9780140434088",
  38: "9780062693662",
  39: "9780062073488",
  40: "9780345539434",
  41: "9780198788607",
  42: "9781476733524",
  43: "9781476728759",
  44: "9780345476098",
  45: "9780140449082",
  46: "9780140442106",
  47: "9780140455113",
  48: "9780394404288",
};
function cover(b) {
  const art = el("div", b.title, "cover-art");
  const code = isbn[b.id];
  if (code) {
    const img = el("img");
    img.decoding = "async";
    img.className = "real-cover";
    img.alt = "Cover of " + b.title;
    img.loading = "lazy";
    img.src =
      "https://covers.openlibrary.org/b/isbn/" + code + "-M.jpg?default=false";
    img.onerror = () => img.remove();
    art.append(img);
  }
  return art;
}
for (const genre of [...new Set(books.map((b) => b.category))].sort()) {
  $("genreFilter").append(el("option", genre));
}
$("genreFilter").onchange = browse;
$("levelFilter").onchange = browse;
// Administration | Fares Mohamed Abdo — authorization enforced by PHP
async function renderAdmin() {
  const status = $("adminStatus");
  $("adminStats").replaceChildren();
  $("adminReviews").replaceChildren();
  if (!admin) {
    status.textContent = online
      ? "Administrator access required."
      : "Connect PHP and MySQL to manage the library.";
    return;
  }
  try {
    const data = await api("admin_stats", {});
    status.textContent = "Connected · administrator access verified";
    for (const [label, value] of [
      ["Registered readers", data.users],
      ["Saved books", data.favorites],
      ["Reviews", data.review_count],
      ["Curated titles", books.length],
    ]) {
      const item = el("article");
      item.append(el("h2", String(value)), el("p", label));
      $("adminStats").append(item);
    }
    for (const r of data.reviews) {
      const item = reviewNode(r);
      item.prepend(
        el(
          "h3",
          books.find((b) => b.id === Number(r.book_id))?.title || "Book",
        ),
      );
      item.append(
        button(
          "Remove review",
          async () => {
            if (!confirm("Remove this review?")) return;
            try {
              await api("admin_delete_review", { review_id: Number(r.id) });
              await renderAdmin();
              toast("Review removed");
            } catch (e) {
              toast(e.message);
            }
          },
          "secondary",
        ),
      );
      $("adminReviews").append(item);
    }
  } catch (e) {
    status.textContent = e.message;
  }
}

if (currentPage === "quiz") quiz();
else if (currentPage === "results") {
  try {
    answers = JSON.parse(sessionStorage.getItem("rw-answers") || "[]");
  } catch {
    answers = [];
  }
  if (answers.length === 4) recommend();
  else
    $("summary").textContent = "Take the mood quiz to see your personal list.";
} else view(currentPage);

document.querySelectorAll("[data-view]").forEach((n) => {
  if (n.dataset.view === currentPage) n.setAttribute("aria-current", "page");
});
