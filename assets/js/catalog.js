// ======================================================
// GOOGLE ANALYTICS 4 (GA4) — PASTE YOUR MEASUREMENT ID BELOW
// ======================================================
const GOOGLE_ANALYTICS_ID = 'G-1RWJ5LZPN4'; // Live GA4 Measurement ID

function initGoogleAnalytics() {
  const id = (GOOGLE_ANALYTICS_ID || '').trim();
  if (!id || id === 'G-XXXXXXXXXX' || window.__ruGaLoaded) return;
  window.__ruGaLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: true });

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

function trackGaPageView(pagePath, pageTitle) {
  if (typeof window.gtag === 'function' && GOOGLE_ANALYTICS_ID && GOOGLE_ANALYTICS_ID !== 'G-XXXXXXXXXX') {
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_title: pageTitle || document.title
    });
  }
}

function trackGaSelectItem(itemTitle, price) {
  if (typeof window.gtag === 'function' && GOOGLE_ANALYTICS_ID && GOOGLE_ANALYTICS_ID !== 'G-XXXXXXXXXX') {
    window.gtag('event', 'select_item', {
      item_list_name: 'Raman Universal Store',
      items: [{ item_name: itemTitle, price: Number(price) || 0, currency: 'INR' }]
    });
  }
}

initGoogleAnalytics();

// ======================================================
// GLOBAL DAY / NIGHT THEME MANAGER (Persists across all pages)
// ======================================================
(function applySavedThemeImmediately() {
  const savedTheme = localStorage.getItem('ru_theme') || 'night';
  if (savedTheme === 'day') {
    document.documentElement.setAttribute('data-theme', 'day');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
})();

function setAppTheme(theme) {
  if (theme === 'day') {
    document.documentElement.setAttribute('data-theme', 'day');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  localStorage.setItem('ru_theme', theme);
  updateThemeButtonsUI();
}

function updateThemeButtonsUI() {
  const current = localStorage.getItem('ru_theme') || 'night';
  const dayBtn = document.getElementById('ru-theme-day');
  const nightBtn = document.getElementById('ru-theme-night');
  if (dayBtn && nightBtn) {
    dayBtn.classList.toggle('active', current === 'day');
    nightBtn.classList.toggle('active', current !== 'day');
  }
}

// Raman Universal Store Catalog & Payment Links (Auto-Generated from raman_catalog_master.xlsx)
const PAYMENT_LINKS = {
  freeSample: "PASTE-LINK-FREE-SAMPLE"
};

const SHOP_CATALOG = {
  "allMegaPacks": [
    {
      "badge": "40% off · Save ₹778",
      "title": "Class VI Mega Pack: everything for the class",
      "description": "16 Lesson PPTs · 3 Worksheets · 3 Study Materials · 3 Question Papers. Separately they cost ₹1945.",
      "originalPrice": 1945,
      "salePrice": 1167,
      "buttonText": "Buy the Mega Pack",
      "paymentLink": "PASTE-LINK-MEGA-VI",
      "isMega": true
    },
    {
      "badge": "40% off · Save ₹1068",
      "title": "Class VII Mega Pack: everything for the class",
      "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
      "originalPrice": 2670,
      "salePrice": 1602,
      "buttonText": "Buy the Mega Pack",
      "paymentLink": "PASTE-LINK-MEGA-VII",
      "isMega": true
    },
    {
      "badge": "40% off · Save ₹1068",
      "title": "Class VIII Mega Pack: everything for the class",
      "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
      "originalPrice": 2670,
      "salePrice": 1602,
      "buttonText": "Buy the Mega Pack",
      "paymentLink": "PASTE-LINK-MEGA-VIII",
      "isMega": true
    },
    {
      "badge": "40% off · Save ₹2007",
      "title": "Class IX Mega Pack: everything for the class",
      "description": "26 Lesson PPTs · 9 Worksheets · 9 Study Materials · 9 Question Papers. Separately they cost ₹5017.",
      "originalPrice": 5017,
      "salePrice": 3010,
      "buttonText": "Buy the Mega Pack",
      "paymentLink": "PASTE-LINK-MEGA-IX",
      "isMega": true
    },
    {
      "badge": "40% off · Save ₹1626",
      "title": "Class X Mega Pack: everything for the class",
      "description": "23 Lesson PPTs · 7 Worksheets · 7 Study Materials · 7 Question Papers. Separately they cost ₹4066.",
      "originalPrice": 4066,
      "salePrice": 2440,
      "buttonText": "Buy the Mega Pack",
      "paymentLink": "PASTE-LINK-MEGA-X",
      "isMega": true
    }
  ],
  "grammarCompletePack": {
    "badge": "40% off · Save ₹590",
    "title": "Complete Grammar Pack",
    "description": "All 25 topics, each with a PPT and a PDF. Separately they cost ₹1475.",
    "originalPrice": 1475,
    "salePrice": 885,
    "buttonText": "Buy the complete pack",
    "paymentLink": "PASTE-LINK-GT-COMPLETE",
    "isMega": true
  },
  "grammarTopics": [
    {
      "tag": "Topic 1",
      "title": "How English Grammar Works",
      "subtitle": "Parts of speech, word, phrase, clause, sentence, subject, verb and object.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-01"
    },
    {
      "tag": "Topic 2",
      "title": "The Parts of Speech",
      "subtitle": "Nouns, verbs, adjectives, adverbs, pronouns, prepositions, conjunctions and more.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-02"
    },
    {
      "tag": "Topic 3",
      "title": "Sentence Structure & Word Order",
      "subtitle": "Complete sentences, fragments, clause patterns, adverb and adjective order.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-03"
    },
    {
      "tag": "Topic 4",
      "title": "Nouns: Countable, Uncountable & Plurals",
      "subtitle": "Kinds of nouns, countable and uncountable, plural rules, collective nouns.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-04"
    },
    {
      "tag": "Topic 5",
      "title": "Articles: A, An, The & the Zero Article",
      "subtitle": "When to use a, an, the, or no article.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-05"
    },
    {
      "tag": "Topic 6",
      "title": "Determiners & Quantifiers",
      "subtitle": "This, that, some, any, much, many, few, little, all, every, each.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-06"
    },
    {
      "tag": "Topic 7",
      "title": "Pronouns & Possessives",
      "subtitle": "Subject and object pronouns, possessives, reflexive pronouns, who and whom.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-07"
    },
    {
      "tag": "Topic 8",
      "title": "The Present Tenses",
      "subtitle": "Present simple and present continuous, with state verbs.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-08"
    },
    {
      "tag": "Topic 9",
      "title": "The Past Tenses",
      "subtitle": "Past simple, past continuous, used to and would.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-09"
    },
    {
      "tag": "Topic 10",
      "title": "The Perfect Tenses & Aspect",
      "subtitle": "Present perfect, present perfect continuous, past perfect.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-10"
    },
    {
      "tag": "Topic 11",
      "title": "Talking About the Future",
      "subtitle": "Will, be going to, present tenses for the future, future continuous and perfect.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-11"
    },
    {
      "tag": "Topic 12",
      "title": "The English Tense System: Putting It All Together",
      "subtitle": "Choosing the right tense; revision of all tenses.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-12"
    },
    {
      "tag": "Topic 13",
      "title": "Modal Verbs",
      "subtitle": "Ability, permission, obligation, advice, possibility, deduction.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-13"
    },
    {
      "tag": "Topic 14",
      "title": "The Passive Voice",
      "subtitle": "Forming and using the passive in all main tenses.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-14"
    },
    {
      "tag": "Topic 15",
      "title": "Conditionals & the Unreal",
      "subtitle": "Zero, first, second, third and mixed conditionals; wishes.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-15"
    },
    {
      "tag": "Topic 16",
      "title": "Reported Speech",
      "subtitle": "Statements, questions, commands and reporting verbs.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-16"
    },
    {
      "tag": "Topic 17",
      "title": "Gerunds & Infinitives",
      "subtitle": "Verb patterns with -ing and to + verb.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-17"
    },
    {
      "tag": "Topic 18",
      "title": "Phrasal Verbs",
      "subtitle": "Common phrasal verbs, types and rules.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-18"
    },
    {
      "tag": "Topic 19",
      "title": "Adjectives & Adverbs",
      "subtitle": "Types, order and position of adjectives and adverbs.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-19"
    },
    {
      "tag": "Topic 20",
      "title": "Comparatives & Superlatives",
      "subtitle": "Comparing things: -er, -est, more, most, as…as.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-20"
    },
    {
      "tag": "Topic 21",
      "title": "Prepositions",
      "subtitle": "Time, place, direction and dependent prepositions.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-21"
    },
    {
      "tag": "Topic 22",
      "title": "Conjunctions & Linking Words",
      "subtitle": "And, but, because, although and other connectors.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-22"
    },
    {
      "tag": "Topic 23",
      "title": "Relative Clauses",
      "subtitle": "Who, which, that, whose; defining and non-defining clauses.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-23"
    },
    {
      "tag": "Topic 24",
      "title": "Questions, Negatives & Tags",
      "subtitle": "Question forms, negatives, question tags and short answers.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-24"
    },
    {
      "tag": "Topic 25",
      "title": "Punctuation, Capitalisation & Common Mistakes",
      "subtitle": "Punctuation marks, capital letters and the most common errors.",
      "formatBadge": "PPT + PDF",
      "price": 59,
      "paymentLink": "PASTE-LINK-GT-25"
    }
  ],
  "lessonPptClasses": [
    {
      "id": "classvi",
      "tabLabel": "Class VI",
      "heading": "Class VI",
      "introText": "Lesson PPTs. Buy a single lesson for ₹49, a unit pack for ₹99, or the complete class pack and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹778",
        "title": "Class VI Mega Pack: everything for the class",
        "description": "16 Lesson PPTs · 3 Worksheets · 3 Study Materials · 3 Question Papers. Separately they cost ₹1945.",
        "originalPrice": 1945,
        "salePrice": 1167,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VI",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹235",
          "title": "Class VI Lesson PPTs: Complete Pack",
          "description": "All 16 lesson PPTs (5 units). Separately they cost ₹784.",
          "originalPrice": 784,
          "salePrice": 549,
          "buttonText": "Buy the pack",
          "paymentLink": "PASTE-LINK-VI-PPT-BUNDLE",
          "isMega": false
        }
      ],
      "units": [
        {
          "title": "Unit 1 · Fables and Folk Tales",
          "items": [
            {
              "tag": "Lesson 1",
              "title": "A Bottle of Dew",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U1-L1"
            },
            {
              "tag": "Lesson 2",
              "title": "The Raven and the Fox",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U1-L2"
            },
            {
              "tag": "Lesson 3",
              "title": "Rama to the Rescue",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U1-L3"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VI · Unit 1 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VI-U1-PACK"
          }
        },
        {
          "title": "Unit 2 · Friendship",
          "items": [
            {
              "tag": "Lesson 4",
              "title": "The Unlikely Best Friends",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U2-L4"
            },
            {
              "tag": "Lesson 5",
              "title": "A Friend's Prayer",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U2-L5"
            },
            {
              "tag": "Lesson 6",
              "title": "The Chair",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U2-L6"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VI · Unit 2 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VI-U2-PACK"
          }
        },
        {
          "title": "Unit 3 · Nurturing Nature",
          "items": [
            {
              "tag": "Lesson 7",
              "title": "Neem Baba",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U3-L7"
            },
            {
              "tag": "Lesson 8",
              "title": "What a Bird Thought",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U3-L8"
            },
            {
              "tag": "Lesson 9",
              "title": "Spices that Heal Us",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U3-L9"
            }
          ],
          "semesterTag": "Semester 2",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VI · Unit 3 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VI-U3-PACK"
          }
        },
        {
          "title": "Unit 4 · Sports and Wellness",
          "items": [
            {
              "tag": "Lesson 10",
              "title": "Change of Heart",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U4-L10"
            },
            {
              "tag": "Lesson 11",
              "title": "The Winner",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U4-L11"
            },
            {
              "tag": "Lesson 12",
              "title": "Yoga - A Way of Life",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U4-L12"
            }
          ],
          "semesterTag": "Semester 2",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VI · Unit 4 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VI-U4-PACK"
          }
        },
        {
          "title": "Unit 5 · Culture and Tradition",
          "items": [
            {
              "tag": "Lesson 13",
              "title": "Hamara Bharat - Incredible India!",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U5-L13"
            },
            {
              "tag": "Lesson 14",
              "title": "The Kites",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U5-L14"
            },
            {
              "tag": "Lesson 15",
              "title": "Ila Sachani: Embroidering Dreams with her Feet",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U5-L15"
            },
            {
              "tag": "Lesson 16",
              "title": "National War Memorial",
              "price": 49,
              "paymentLink": "PASTE-LINK-VI-U5-L16"
            }
          ],
          "semesterTag": "Semester 2",
          "unitPack": {
            "badge": "Best value · Save ₹97",
            "title": "Class VI · Unit 5 Pack · all 4 lessons",
            "description": "4 separate lessons cost ₹196. Get the full unit for only ₹99.",
            "originalPrice": 196,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VI-U5-PACK"
          }
        }
      ],
      "bookSubtitle": "Spring Bloom"
    },
    {
      "id": "classvii",
      "tabLabel": "Class VII",
      "heading": "Class VII",
      "introText": "Lesson PPTs. Buy a single lesson for ₹49, a unit pack for ₹99, or the complete class pack and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹221",
          "title": "Class VII Lesson PPTs: Complete Pack",
          "description": "All 15 lesson PPTs (5 units). Separately they cost ₹735.",
          "originalPrice": 735,
          "salePrice": 514,
          "buttonText": "Buy the pack",
          "paymentLink": "PASTE-LINK-VII-PPT-BUNDLE",
          "isMega": false
        }
      ],
      "units": [
        {
          "title": "Unit 1 · Learning Together",
          "items": [
            {
              "tag": "Lesson 1",
              "title": "The Day the River Spoke",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U1-L1"
            },
            {
              "tag": "Lesson 2",
              "title": "Try Again",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U1-L2"
            },
            {
              "tag": "Lesson 3",
              "title": "Three Days to See",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U1-L3"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VII · Unit 1 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VII-U1-PACK"
          }
        },
        {
          "title": "Unit 2 · Wit and Humour",
          "items": [
            {
              "tag": "Lesson 4",
              "title": "Animals, Birds, and Dr. Dolittle",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U2-L4"
            },
            {
              "tag": "Lesson 5",
              "title": "A Funny Man",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U2-L5"
            },
            {
              "tag": "Lesson 6",
              "title": "Say the Right Thing",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U2-L6"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VII · Unit 2 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VII-U2-PACK"
          }
        },
        {
          "title": "Unit 3 · Dreams and Discoveries",
          "items": [
            {
              "tag": "Lesson 7",
              "title": "My Brother's Great Invention",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U3-L7"
            },
            {
              "tag": "Lesson 8",
              "title": "Paper Boats",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U3-L8"
            },
            {
              "tag": "Lesson 9",
              "title": "North, South, East, West",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U3-L9"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VII · Unit 3 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VII-U3-PACK"
          }
        },
        {
          "title": "Unit 4 · Travel and Adventure",
          "items": [
            {
              "tag": "Lesson 10",
              "title": "The Tunnel",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U4-L10"
            },
            {
              "tag": "Lesson 11",
              "title": "Travel",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U4-L11"
            },
            {
              "tag": "Lesson 12",
              "title": "Conquering the Summit",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U4-L12"
            }
          ],
          "semesterTag": "Semester 2",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VII · Unit 4 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VII-U4-PACK"
          }
        },
        {
          "title": "Unit 5 · Bravehearts",
          "items": [
            {
              "tag": "Lesson 13",
              "title": "A Homage to our Brave Soldiers",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U5-L13"
            },
            {
              "tag": "Lesson 14",
              "title": "My Dear Soldiers",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U5-L14"
            },
            {
              "tag": "Lesson 15",
              "title": "Rani Abbakka",
              "price": 49,
              "paymentLink": "PASTE-LINK-VII-U5-L15"
            }
          ],
          "semesterTag": "Semester 2",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VII · Unit 5 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VII-U5-PACK"
          }
        }
      ],
      "bookSubtitle": "Honey Bloom"
    },
    {
      "id": "classviii",
      "tabLabel": "Class VIII",
      "heading": "Class VIII",
      "introText": "Lesson PPTs. Buy a single lesson for ₹49, a unit pack for ₹99, or the complete class pack and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VIII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VIII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹221",
          "title": "Class VIII Lesson PPTs: Complete Pack",
          "description": "All 15 lesson PPTs (5 units). Separately they cost ₹735.",
          "originalPrice": 735,
          "salePrice": 514,
          "buttonText": "Buy the pack",
          "paymentLink": "PASTE-LINK-VIII-PPT-BUNDLE",
          "isMega": false
        }
      ],
      "units": [
        {
          "title": "Unit 1 · Wit and Wisdom",
          "items": [
            {
              "tag": "Lesson 1",
              "title": "The Wit that Won Hearts",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U1-L1"
            },
            {
              "tag": "Lesson 2",
              "title": "A Concrete Example",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U1-L2"
            },
            {
              "tag": "Lesson 3",
              "title": "Wisdom Paves the Way",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U1-L3"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VIII · Unit 1 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VIII-U1-PACK"
          }
        },
        {
          "title": "Unit 2 · Values and Dispositions",
          "items": [
            {
              "tag": "Lesson 4",
              "title": "A Tale of Valour: Major Somanath Sharma and the Battle of Badgam",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U2-L4"
            },
            {
              "tag": "Lesson 5",
              "title": "Somebody's Mother",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U2-L5"
            },
            {
              "tag": "Lesson 6",
              "title": "Verghese Kurien - I Too Had A Dream",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U2-L6"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VIII · Unit 2 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VIII-U2-PACK"
          }
        },
        {
          "title": "Unit 3 · Mystery and Magic",
          "items": [
            {
              "tag": "Lesson 7",
              "title": "The Case of the Fifth Word",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U3-L7"
            },
            {
              "tag": "Lesson 8",
              "title": "The Magic Brush of Dreams",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U3-L8"
            },
            {
              "tag": "Lesson 9",
              "title": "Spectacular Wonders",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U3-L9"
            }
          ],
          "semesterTag": "Semester 1",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VIII · Unit 3 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VIII-U3-PACK"
          }
        },
        {
          "title": "Unit 4 · Environment",
          "items": [
            {
              "tag": "Lesson 10",
              "title": "The Cherry Tree",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U4-L10"
            },
            {
              "tag": "Lesson 11",
              "title": "Harvest Hymn",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U4-L11"
            },
            {
              "tag": "Lesson 12",
              "title": "Waiting for the Rain",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U4-L12"
            }
          ],
          "semesterTag": "Semester 2",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VIII · Unit 4 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VIII-U4-PACK"
          }
        },
        {
          "title": "Unit 5 · Science and Curiosity",
          "items": [
            {
              "tag": "Lesson 13",
              "title": "Feathered Friend",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U5-L13"
            },
            {
              "tag": "Lesson 14",
              "title": "Magnifying Glass",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U5-L14"
            },
            {
              "tag": "Lesson 15",
              "title": "Bibha Chowdhuri: The Beam of Light that Lit the Path for Women in Indian Science",
              "price": 49,
              "paymentLink": "PASTE-LINK-VIII-U5-L15"
            }
          ],
          "semesterTag": "Semester 2",
          "unitPack": {
            "badge": "Best value · Save ₹48",
            "title": "Class VIII · Unit 5 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹147. Get the full unit for only ₹99.",
            "originalPrice": 147,
            "salePrice": 99,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-VIII-U5-PACK"
          }
        }
      ],
      "bookSubtitle": "Blooming Minds"
    },
    {
      "id": "classix",
      "tabLabel": "Class IX",
      "heading": "Class IX",
      "introText": "Lesson PPTs. Buy a single lesson for ₹59, or a whole unit as one pack and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹2007",
        "title": "Class IX Mega Pack: everything for the class",
        "description": "26 Lesson PPTs · 9 Worksheets · 9 Study Materials · 9 Question Papers. Separately they cost ₹5017.",
        "originalPrice": 5017,
        "salePrice": 3010,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-IX",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹301",
          "title": "Class IX Textbook Complete Pack",
          "description": "All 17 textbook lesson PPTs (9 textbook units). Separately they cost ₹1003.",
          "originalPrice": 1003,
          "salePrice": 702,
          "buttonText": "Buy the pack",
          "paymentLink": "PASTE-LINK-IX-TEXTBOOK-BUNDLE",
          "isMega": false
        },
        {
          "badge": "30% off · Save ₹460",
          "title": "Class IX Complete Pack: Textbook + Supplementary Reader",
          "description": "All 17 textbook lessons and all 9 Supplementary Reader stories, 26 PPTs in all. Separately they cost ₹1534.",
          "originalPrice": 1534,
          "salePrice": 1074,
          "buttonText": "Buy the pack",
          "paymentLink": "PASTE-LINK-IX-COMPLETE-BUNDLE",
          "isMega": false
        }
      ],
      "units": [
        {
          "title": "Unit 1",
          "items": [
            {
              "tag": "Lesson 1",
              "title": "The Fun They Had",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U1-L1"
            },
            {
              "tag": "Lesson 2",
              "title": "The Road Not Taken",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U1-L2"
            }
          ],
          "sectionHeader": "Class IX · Textbook",
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 1 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U1-PACK"
          }
        },
        {
          "title": "Unit 2",
          "items": [
            {
              "tag": "Lesson 3",
              "title": "The Sound of Music",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U2-L3",
              "subtitle": "I. Evelyn Glennie · II. Bismillah Khan"
            },
            {
              "tag": "Lesson 4",
              "title": "Wind",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U2-L4"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 2 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U2-PACK"
          }
        },
        {
          "title": "Unit 3",
          "items": [
            {
              "tag": "Lesson 5",
              "title": "The Little Girl",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U3-L5"
            },
            {
              "tag": "Lesson 6",
              "title": "Rain on the Roof",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U3-L6"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 3 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U3-PACK"
          }
        },
        {
          "title": "Unit 4",
          "items": [
            {
              "tag": "Lesson 7",
              "title": "A Truly Beautiful Mind",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U4-L7"
            },
            {
              "tag": "Lesson 8",
              "title": "The Lake Isle of Innisfree",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U4-L8"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 4 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U4-PACK"
          }
        },
        {
          "title": "Unit 5",
          "items": [
            {
              "tag": "Lesson 9",
              "title": "The Snake and the Mirror",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U5-L9"
            },
            {
              "tag": "Lesson 10",
              "title": "A Legend of the Northland",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U5-L10"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 5 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U5-PACK"
          }
        },
        {
          "title": "Unit 6",
          "items": [
            {
              "tag": "Lesson 11",
              "title": "My Childhood",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U6-L11"
            },
            {
              "tag": "Lesson 12",
              "title": "No Men Are Foreign",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U6-L12"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 6 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U6-PACK"
          }
        },
        {
          "title": "Unit 7",
          "items": [
            {
              "tag": "Lesson 13",
              "title": "Reach for the Top",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U7-L13",
              "subtitle": "I. Santosh Yadav · II. Maria Sharapova"
            },
            {
              "tag": "Lesson 14",
              "title": "On Killing a Tree",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U7-L14"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 7 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U7-PACK"
          }
        },
        {
          "title": "Unit 8",
          "items": [
            {
              "tag": "Lesson 15",
              "title": "Kathmandu",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U8-L15"
            },
            {
              "tag": "Lesson 16",
              "title": "A Slumber Did My Spirit Seal",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U8-L16"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class IX · Unit 8 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-IX-U8-PACK"
          }
        },
        {
          "title": "Unit 9",
          "items": [
            {
              "tag": "Lesson 17",
              "title": "If I Were You",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-U9-L17"
            }
          ]
        },
        {
          "title": "Part 1 · Stories 1 to 3",
          "items": [
            {
              "tag": "Story 1",
              "title": "The Lost Child",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P1-L1"
            },
            {
              "tag": "Story 2",
              "title": "The Adventures of Toto",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P1-L2"
            },
            {
              "tag": "Story 3",
              "title": "Iswaran the Storyteller",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P1-L3"
            }
          ],
          "sectionHeader": "Class IX · Supplementary Reader",
          "unitPack": {
            "badge": "30% off · Save ₹53",
            "title": "Class IX Supplementary Reader · Part 1 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹177. Get the full part for only ₹124.",
            "originalPrice": 177,
            "salePrice": 124,
            "buttonText": "Buy part pack",
            "paymentLink": "PASTE-LINK-IX-SR-P1-PACK"
          }
        },
        {
          "title": "Part 2 · Stories 4 to 6",
          "items": [
            {
              "tag": "Story 4",
              "title": "In the Kingdom of Fools",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P2-L4"
            },
            {
              "tag": "Story 5",
              "title": "The Happy Prince",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P2-L5"
            },
            {
              "tag": "Story 6",
              "title": "Weathering the Storm in Ersama",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P2-L6"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹53",
            "title": "Class IX Supplementary Reader · Part 2 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹177. Get the full part for only ₹124.",
            "originalPrice": 177,
            "salePrice": 124,
            "buttonText": "Buy part pack",
            "paymentLink": "PASTE-LINK-IX-SR-P2-PACK"
          }
        },
        {
          "title": "Part 3 · Stories 7 to 9",
          "items": [
            {
              "tag": "Story 7",
              "title": "The Last Leaf",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P3-L7"
            },
            {
              "tag": "Story 8",
              "title": "A House Is Not a Home",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P3-L8"
            },
            {
              "tag": "Story 9",
              "title": "The Beggar",
              "price": 59,
              "paymentLink": "PASTE-LINK-IX-SR-P3-L9"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹53",
            "title": "Class IX Supplementary Reader · Part 3 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹177. Get the full part for only ₹124.",
            "originalPrice": 177,
            "salePrice": 124,
            "buttonText": "Buy part pack",
            "paymentLink": "PASTE-LINK-IX-SR-P3-PACK"
          }
        }
      ]
    },
    {
      "id": "classx",
      "tabLabel": "Class X",
      "heading": "Class X",
      "introText": "Lesson PPTs. Buy a single lesson for ₹59, or a whole unit as one pack and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1626",
        "title": "Class X Mega Pack: everything for the class",
        "description": "23 Lesson PPTs · 7 Worksheets · 7 Study Materials · 7 Question Papers. Separately they cost ₹4066.",
        "originalPrice": 4066,
        "salePrice": 2440,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-X",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹265",
          "title": "Class X Textbook Complete Pack",
          "description": "All 15 textbook lesson PPTs (7 textbook units). Separately they cost ₹885.",
          "originalPrice": 885,
          "salePrice": 620,
          "buttonText": "Buy the pack",
          "paymentLink": "PASTE-LINK-X-TEXTBOOK-BUNDLE",
          "isMega": false
        },
        {
          "badge": "30% off · Save ₹407",
          "title": "Class X Complete Pack: Textbook + Supplementary Reader",
          "description": "All 15 textbook lessons and all 8 Supplementary Reader stories, 23 PPTs in all. Separately they cost ₹1357.",
          "originalPrice": 1357,
          "salePrice": 950,
          "buttonText": "Buy the pack",
          "paymentLink": "PASTE-LINK-X-COMPLETE-BUNDLE",
          "isMega": false
        }
      ],
      "units": [
        {
          "title": "Unit 1",
          "items": [
            {
              "tag": "Lesson 1",
              "title": "A Letter to God",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U1-L1"
            },
            {
              "tag": "Lesson 2",
              "title": "Dust of Snow",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U1-L2"
            }
          ],
          "sectionHeader": "Class X · Textbook",
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class X · Unit 1 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-X-U1-PACK"
          }
        },
        {
          "title": "Unit 2",
          "items": [
            {
              "tag": "Lesson 3",
              "title": "Nelson Mandela: Long Walk to Freedom",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U2-L3"
            },
            {
              "tag": "Lesson 4",
              "title": "A Tiger in the Zoo",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U2-L4"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class X · Unit 2 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-X-U2-PACK"
          }
        },
        {
          "title": "Unit 3",
          "items": [
            {
              "tag": "Lesson 5",
              "title": "Two Stories about Flying",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U3-L5",
              "subtitle": "I. His First Flight · II. Black Aeroplane"
            },
            {
              "tag": "Lesson 6",
              "title": "How to Tell Wild Animals",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U3-L6"
            },
            {
              "tag": "Lesson 7",
              "title": "The Ball Poem",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U3-L7"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹53",
            "title": "Class X · Unit 3 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹177. Get the full unit for only ₹124.",
            "originalPrice": 177,
            "salePrice": 124,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-X-U3-PACK"
          }
        },
        {
          "title": "Unit 4",
          "items": [
            {
              "tag": "Lesson 8",
              "title": "From the Diary of Anne Frank",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U4-L8"
            },
            {
              "tag": "Lesson 9",
              "title": "Amanda!",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U4-L9"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class X · Unit 4 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-X-U4-PACK"
          }
        },
        {
          "title": "Unit 5",
          "items": [
            {
              "tag": "Lesson 10",
              "title": "Glimpses of India",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U5-L10",
              "subtitle": "I. A Baker from Goa · II. Coorg · III. Tea from Assam"
            },
            {
              "tag": "Lesson 11",
              "title": "The Trees",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U5-L11"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class X · Unit 5 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-X-U5-PACK"
          }
        },
        {
          "title": "Unit 6",
          "items": [
            {
              "tag": "Lesson 12",
              "title": "Madam Rides the Bus",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U6-L12"
            },
            {
              "tag": "Lesson 13",
              "title": "The Tale of Custard the Dragon",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U6-L13"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class X · Unit 6 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-X-U6-PACK"
          }
        },
        {
          "title": "Unit 7",
          "items": [
            {
              "tag": "Lesson 14",
              "title": "The Sermon at Benares",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U7-L14"
            },
            {
              "tag": "Lesson 15",
              "title": "Fire and Ice",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-U7-L15"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class X · Unit 7 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full unit for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy unit pack",
            "paymentLink": "PASTE-LINK-X-U7-PACK"
          }
        },
        {
          "title": "Part 1 · Stories 1 to 3",
          "items": [
            {
              "tag": "Story 1",
              "title": "A Triumph of Surgery",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P1-L1"
            },
            {
              "tag": "Story 2",
              "title": "The Thief's Story",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P1-L2"
            },
            {
              "tag": "Story 3",
              "title": "The Midnight Visitor",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P1-L3"
            }
          ],
          "sectionHeader": "Class X · Supplementary Reader",
          "unitPack": {
            "badge": "30% off · Save ₹53",
            "title": "Class X Supplementary Reader · Part 1 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹177. Get the full part for only ₹124.",
            "originalPrice": 177,
            "salePrice": 124,
            "buttonText": "Buy part pack",
            "paymentLink": "PASTE-LINK-X-SR-P1-PACK"
          }
        },
        {
          "title": "Part 2 · Stories 4 to 6",
          "items": [
            {
              "tag": "Story 4",
              "title": "A Question of Trust",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P2-L4"
            },
            {
              "tag": "Story 5",
              "title": "Footprints without Feet",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P2-L5"
            },
            {
              "tag": "Story 6",
              "title": "The Making of a Scientist",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P2-L6"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹53",
            "title": "Class X Supplementary Reader · Part 2 Pack · all 3 lessons",
            "description": "3 separate lessons cost ₹177. Get the full part for only ₹124.",
            "originalPrice": 177,
            "salePrice": 124,
            "buttonText": "Buy part pack",
            "paymentLink": "PASTE-LINK-X-SR-P2-PACK"
          }
        },
        {
          "title": "Part 3 · Stories 7 and 8",
          "items": [
            {
              "tag": "Story 7",
              "title": "The Necklace",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P3-L7"
            },
            {
              "tag": "Story 8",
              "title": "Bholi",
              "price": 59,
              "paymentLink": "PASTE-LINK-X-SR-P3-L8"
            }
          ],
          "unitPack": {
            "badge": "30% off · Save ₹35",
            "title": "Class X Supplementary Reader · Part 3 Pack · all 2 lessons",
            "description": "2 separate lessons cost ₹118. Get the full part for only ₹83.",
            "originalPrice": 118,
            "salePrice": 83,
            "buttonText": "Buy part pack",
            "paymentLink": "PASTE-LINK-X-SR-P3-PACK"
          }
        }
      ]
    }
  ],
  "worksheetClasses": [
    {
      "id": "classvi",
      "tabLabel": "Class VI",
      "heading": "Class VI",
      "introText": "Practice worksheets, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹778",
        "title": "Class VI Mega Pack: everything for the class",
        "description": "16 Lesson PPTs · 3 Worksheets · 3 Study Materials · 3 Question Papers. Separately they cost ₹1945.",
        "originalPrice": 1945,
        "salePrice": 1167,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VI",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹116",
          "title": "Class VI Worksheets: Complete Pack",
          "description": "All 3 units together. Separately they cost ₹387.",
          "originalPrice": 387,
          "salePrice": 271,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-WS-VI-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VI Units",
          "items": [
            {
              "tag": "Unit 3 · Semester 2",
              "title": "Nurturing Nature",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VI-U3",
              "subtitle": "Covers: Neem Baba · What a Bird Thought · Spices that Heal Us"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Sports and Wellness",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VI-U4",
              "subtitle": "Covers: Change of Heart · The Winner · Yoga - A Way of Life"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Culture and Tradition",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VI-U5",
              "subtitle": "Covers: Hamara Bharat - Incredible India! · The Kites · Ila Sachani · National War Memorial"
            }
          ]
        }
      ]
    },
    {
      "id": "classvii",
      "tabLabel": "Class VII",
      "heading": "Class VII",
      "introText": "Practice worksheets, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹194",
          "title": "Class VII Worksheets: Complete Pack",
          "description": "All 5 units together. Separately they cost ₹645.",
          "originalPrice": 645,
          "salePrice": 451,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-WS-VII-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VII Units",
          "items": [
            {
              "tag": "Unit 1 · Semester 1",
              "title": "Learning Together",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VII-U1",
              "subtitle": "Covers: The Day the River Spoke · Try Again · Three Days to See"
            },
            {
              "tag": "Unit 2 · Semester 1",
              "title": "Wit and Humour",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VII-U2",
              "subtitle": "Covers: Animals, Birds, and Dr. Dolittle · A Funny Man · Say the Right Thing"
            },
            {
              "tag": "Unit 3 · Semester 1",
              "title": "Dreams and Discoveries",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VII-U3",
              "subtitle": "Covers: My Brother's Great Invention · Paper Boats · North, South, East, West"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Travel and Adventure",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VII-U4",
              "subtitle": "Covers: The Tunnel · Travel · Conquering the Summit"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Bravehearts",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VII-U5",
              "subtitle": "Covers: A Homage to our Brave Soldiers · My Dear Soldiers · Rani Abbakka"
            }
          ]
        }
      ]
    },
    {
      "id": "classviii",
      "tabLabel": "Class VIII",
      "heading": "Class VIII",
      "introText": "Practice worksheets, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VIII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VIII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹194",
          "title": "Class VIII Worksheets: Complete Pack",
          "description": "All 5 units together. Separately they cost ₹645.",
          "originalPrice": 645,
          "salePrice": 451,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-WS-VIII-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VIII Units",
          "items": [
            {
              "tag": "Unit 1 · Semester 1",
              "title": "Wit and Wisdom",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VIII-U1",
              "subtitle": "Covers: The Wit that Won Hearts · A Concrete Example · Wisdom Paves the Way"
            },
            {
              "tag": "Unit 2 · Semester 1",
              "title": "Values and Dispositions",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VIII-U2",
              "subtitle": "Covers: A Tale of Valour · Somebody's Mother · Verghese Kurien - I Too Had A Dream"
            },
            {
              "tag": "Unit 3 · Semester 1",
              "title": "Mystery and Magic",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VIII-U3",
              "subtitle": "Covers: The Case of the Fifth Word · The Magic Brush of Dreams · Spectacular Wonders"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Environment",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VIII-U4",
              "subtitle": "Covers: The Cherry Tree · Harvest Hymn · Waiting for the Rain"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Science and Curiosity",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-VIII-U5",
              "subtitle": "Covers: Feathered Friend · Magnifying Glass · Bibha Chowdhuri"
            }
          ]
        }
      ]
    },
    {
      "id": "classix",
      "tabLabel": "Class IX",
      "heading": "Class IX",
      "introText": "Practice worksheets, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹2007",
        "title": "Class IX Mega Pack: everything for the class",
        "description": "26 Lesson PPTs · 9 Worksheets · 9 Study Materials · 9 Question Papers. Separately they cost ₹5017.",
        "originalPrice": 5017,
        "salePrice": 3010,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-IX",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹348",
          "title": "Class IX Worksheets: Complete Pack",
          "description": "All 9 units together. Separately they cost ₹1161.",
          "originalPrice": 1161,
          "salePrice": 813,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-WS-IX-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class IX Units",
          "items": [
            {
              "tag": "Unit 1",
              "title": "The Fun They Had · The Road Not Taken",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U1"
            },
            {
              "tag": "Unit 2",
              "title": "The Sound of Music · Wind",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U2"
            },
            {
              "tag": "Unit 3",
              "title": "The Little Girl · Rain on the Roof",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U3"
            },
            {
              "tag": "Unit 4",
              "title": "A Truly Beautiful Mind · The Lake Isle of Innisfree",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U4"
            },
            {
              "tag": "Unit 5",
              "title": "The Snake and the Mirror · A Legend of the Northland",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U5"
            },
            {
              "tag": "Unit 6",
              "title": "My Childhood · No Men Are Foreign",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U6"
            },
            {
              "tag": "Unit 7",
              "title": "Reach for the Top · On Killing a Tree",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U7"
            },
            {
              "tag": "Unit 8",
              "title": "Kathmandu · A Slumber Did My Spirit Seal",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U8"
            },
            {
              "tag": "Unit 9",
              "title": "If I Were You",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-IX-U9"
            }
          ]
        }
      ]
    },
    {
      "id": "classx",
      "tabLabel": "Class X",
      "heading": "Class X",
      "introText": "Practice worksheets, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1626",
        "title": "Class X Mega Pack: everything for the class",
        "description": "23 Lesson PPTs · 7 Worksheets · 7 Study Materials · 7 Question Papers. Separately they cost ₹4066.",
        "originalPrice": 4066,
        "salePrice": 2440,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-X",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹271",
          "title": "Class X Worksheets: Complete Pack",
          "description": "All 7 units together. Separately they cost ₹903.",
          "originalPrice": 903,
          "salePrice": 632,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-WS-X-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class X Units",
          "items": [
            {
              "tag": "Unit 1",
              "title": "A Letter to God · Dust of Snow",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-X-U1"
            },
            {
              "tag": "Unit 2",
              "title": "Nelson Mandela: Long Walk to Freedom · A Tiger in the Zoo",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-X-U2"
            },
            {
              "tag": "Unit 3",
              "title": "Two Stories about Flying · How to Tell Wild Animals · The Ball Poem",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-X-U3"
            },
            {
              "tag": "Unit 4",
              "title": "From the Diary of Anne Frank · Amanda!",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-X-U4"
            },
            {
              "tag": "Unit 5",
              "title": "Glimpses of India · The Trees",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-X-U5"
            },
            {
              "tag": "Unit 6",
              "title": "Madam Rides the Bus · The Tale of Custard the Dragon",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-X-U6"
            },
            {
              "tag": "Unit 7",
              "title": "The Sermon at Benares · Fire and Ice",
              "price": 129,
              "paymentLink": "PASTE-LINK-WS-X-U7"
            }
          ]
        }
      ]
    }
  ],
  "studyMaterialClasses": [
    {
      "id": "classvi",
      "tabLabel": "Class VI",
      "heading": "Class VI",
      "introText": "Study materials, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹778",
        "title": "Class VI Mega Pack: everything for the class",
        "description": "16 Lesson PPTs · 3 Worksheets · 3 Study Materials · 3 Question Papers. Separately they cost ₹1945.",
        "originalPrice": 1945,
        "salePrice": 1167,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VI",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹116",
          "title": "Class VI Study Materials: Complete Pack",
          "description": "All 3 units together. Separately they cost ₹387.",
          "originalPrice": 387,
          "salePrice": 271,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-SM-VI-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VI Units",
          "items": [
            {
              "tag": "Unit 3 · Semester 2",
              "title": "Nurturing Nature",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VI-U3",
              "subtitle": "Covers: Neem Baba · What a Bird Thought · Spices that Heal Us"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Sports and Wellness",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VI-U4",
              "subtitle": "Covers: Change of Heart · The Winner · Yoga - A Way of Life"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Culture and Tradition",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VI-U5",
              "subtitle": "Covers: Hamara Bharat - Incredible India! · The Kites · Ila Sachani · National War Memorial"
            }
          ]
        }
      ]
    },
    {
      "id": "classvii",
      "tabLabel": "Class VII",
      "heading": "Class VII",
      "introText": "Study materials, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹194",
          "title": "Class VII Study Materials: Complete Pack",
          "description": "All 5 units together. Separately they cost ₹645.",
          "originalPrice": 645,
          "salePrice": 451,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-SM-VII-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VII Units",
          "items": [
            {
              "tag": "Unit 1 · Semester 1",
              "title": "Learning Together",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VII-U1",
              "subtitle": "Covers: The Day the River Spoke · Try Again · Three Days to See"
            },
            {
              "tag": "Unit 2 · Semester 1",
              "title": "Wit and Humour",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VII-U2",
              "subtitle": "Covers: Animals, Birds, and Dr. Dolittle · A Funny Man · Say the Right Thing"
            },
            {
              "tag": "Unit 3 · Semester 1",
              "title": "Dreams and Discoveries",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VII-U3",
              "subtitle": "Covers: My Brother's Great Invention · Paper Boats · North, South, East, West"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Travel and Adventure",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VII-U4",
              "subtitle": "Covers: The Tunnel · Travel · Conquering the Summit"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Bravehearts",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VII-U5",
              "subtitle": "Covers: A Homage to our Brave Soldiers · My Dear Soldiers · Rani Abbakka"
            }
          ]
        }
      ]
    },
    {
      "id": "classviii",
      "tabLabel": "Class VIII",
      "heading": "Class VIII",
      "introText": "Study materials, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VIII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VIII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹194",
          "title": "Class VIII Study Materials: Complete Pack",
          "description": "All 5 units together. Separately they cost ₹645.",
          "originalPrice": 645,
          "salePrice": 451,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-SM-VIII-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VIII Units",
          "items": [
            {
              "tag": "Unit 1 · Semester 1",
              "title": "Wit and Wisdom",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VIII-U1",
              "subtitle": "Covers: The Wit that Won Hearts · A Concrete Example · Wisdom Paves the Way"
            },
            {
              "tag": "Unit 2 · Semester 1",
              "title": "Values and Dispositions",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VIII-U2",
              "subtitle": "Covers: A Tale of Valour · Somebody's Mother · Verghese Kurien - I Too Had A Dream"
            },
            {
              "tag": "Unit 3 · Semester 1",
              "title": "Mystery and Magic",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VIII-U3",
              "subtitle": "Covers: The Case of the Fifth Word · The Magic Brush of Dreams · Spectacular Wonders"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Environment",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VIII-U4",
              "subtitle": "Covers: The Cherry Tree · Harvest Hymn · Waiting for the Rain"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Science and Curiosity",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-VIII-U5",
              "subtitle": "Covers: Feathered Friend · Magnifying Glass · Bibha Chowdhuri"
            }
          ]
        }
      ]
    },
    {
      "id": "classix",
      "tabLabel": "Class IX",
      "heading": "Class IX",
      "introText": "Study materials, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹2007",
        "title": "Class IX Mega Pack: everything for the class",
        "description": "26 Lesson PPTs · 9 Worksheets · 9 Study Materials · 9 Question Papers. Separately they cost ₹5017.",
        "originalPrice": 5017,
        "salePrice": 3010,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-IX",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹348",
          "title": "Class IX Study Materials: Complete Pack",
          "description": "All 9 units together. Separately they cost ₹1161.",
          "originalPrice": 1161,
          "salePrice": 813,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-SM-IX-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class IX Units",
          "items": [
            {
              "tag": "Unit 1",
              "title": "The Fun They Had · The Road Not Taken",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U1"
            },
            {
              "tag": "Unit 2",
              "title": "The Sound of Music · Wind",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U2"
            },
            {
              "tag": "Unit 3",
              "title": "The Little Girl · Rain on the Roof",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U3"
            },
            {
              "tag": "Unit 4",
              "title": "A Truly Beautiful Mind · The Lake Isle of Innisfree",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U4"
            },
            {
              "tag": "Unit 5",
              "title": "The Snake and the Mirror · A Legend of the Northland",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U5"
            },
            {
              "tag": "Unit 6",
              "title": "My Childhood · No Men Are Foreign",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U6"
            },
            {
              "tag": "Unit 7",
              "title": "Reach for the Top · On Killing a Tree",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U7"
            },
            {
              "tag": "Unit 8",
              "title": "Kathmandu · A Slumber Did My Spirit Seal",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U8"
            },
            {
              "tag": "Unit 9",
              "title": "If I Were You",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-IX-U9"
            }
          ]
        }
      ]
    },
    {
      "id": "classx",
      "tabLabel": "Class X",
      "heading": "Class X",
      "introText": "Study materials, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1626",
        "title": "Class X Mega Pack: everything for the class",
        "description": "23 Lesson PPTs · 7 Worksheets · 7 Study Materials · 7 Question Papers. Separately they cost ₹4066.",
        "originalPrice": 4066,
        "salePrice": 2440,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-X",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹271",
          "title": "Class X Study Materials: Complete Pack",
          "description": "All 7 units together. Separately they cost ₹903.",
          "originalPrice": 903,
          "salePrice": 632,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-SM-X-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class X Units",
          "items": [
            {
              "tag": "Unit 1",
              "title": "A Letter to God · Dust of Snow",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-X-U1"
            },
            {
              "tag": "Unit 2",
              "title": "Nelson Mandela: Long Walk to Freedom · A Tiger in the Zoo",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-X-U2"
            },
            {
              "tag": "Unit 3",
              "title": "Two Stories about Flying · How to Tell Wild Animals · The Ball Poem",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-X-U3"
            },
            {
              "tag": "Unit 4",
              "title": "From the Diary of Anne Frank · Amanda!",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-X-U4"
            },
            {
              "tag": "Unit 5",
              "title": "Glimpses of India · The Trees",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-X-U5"
            },
            {
              "tag": "Unit 6",
              "title": "Madam Rides the Bus · The Tale of Custard the Dragon",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-X-U6"
            },
            {
              "tag": "Unit 7",
              "title": "The Sermon at Benares · Fire and Ice",
              "price": 129,
              "paymentLink": "PASTE-LINK-SM-X-U7"
            }
          ]
        }
      ]
    }
  ],
  "questionPaperClasses": [
    {
      "id": "classvi",
      "tabLabel": "Class VI",
      "heading": "Class VI",
      "introText": "Question papers, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹778",
        "title": "Class VI Mega Pack: everything for the class",
        "description": "16 Lesson PPTs · 3 Worksheets · 3 Study Materials · 3 Question Papers. Separately they cost ₹1945.",
        "originalPrice": 1945,
        "salePrice": 1167,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VI",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹116",
          "title": "Class VI Question Papers: Complete Pack",
          "description": "All 3 units together. Separately they cost ₹387.",
          "originalPrice": 387,
          "salePrice": 271,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-QP-VI-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VI Units",
          "items": [
            {
              "tag": "Unit 3 · Semester 2",
              "title": "Nurturing Nature",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VI-U3",
              "subtitle": "Covers: Neem Baba · What a Bird Thought · Spices that Heal Us"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Sports and Wellness",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VI-U4",
              "subtitle": "Covers: Change of Heart · The Winner · Yoga - A Way of Life"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Culture and Tradition",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VI-U5",
              "subtitle": "Covers: Hamara Bharat - Incredible India! · The Kites · Ila Sachani · National War Memorial"
            }
          ]
        }
      ]
    },
    {
      "id": "classvii",
      "tabLabel": "Class VII",
      "heading": "Class VII",
      "introText": "Question papers, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹194",
          "title": "Class VII Question Papers: Complete Pack",
          "description": "All 5 units together. Separately they cost ₹645.",
          "originalPrice": 645,
          "salePrice": 451,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-QP-VII-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VII Units",
          "items": [
            {
              "tag": "Unit 1 · Semester 1",
              "title": "Learning Together",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VII-U1",
              "subtitle": "Covers: The Day the River Spoke · Try Again · Three Days to See"
            },
            {
              "tag": "Unit 2 · Semester 1",
              "title": "Wit and Humour",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VII-U2",
              "subtitle": "Covers: Animals, Birds, and Dr. Dolittle · A Funny Man · Say the Right Thing"
            },
            {
              "tag": "Unit 3 · Semester 1",
              "title": "Dreams and Discoveries",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VII-U3",
              "subtitle": "Covers: My Brother's Great Invention · Paper Boats · North, South, East, West"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Travel and Adventure",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VII-U4",
              "subtitle": "Covers: The Tunnel · Travel · Conquering the Summit"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Bravehearts",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VII-U5",
              "subtitle": "Covers: A Homage to our Brave Soldiers · My Dear Soldiers · Rani Abbakka"
            }
          ]
        }
      ]
    },
    {
      "id": "classviii",
      "tabLabel": "Class VIII",
      "heading": "Class VIII",
      "introText": "Question papers, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1068",
        "title": "Class VIII Mega Pack: everything for the class",
        "description": "15 Lesson PPTs · 5 Worksheets · 5 Study Materials · 5 Question Papers. Separately they cost ₹2670.",
        "originalPrice": 2670,
        "salePrice": 1602,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-VIII",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹194",
          "title": "Class VIII Question Papers: Complete Pack",
          "description": "All 5 units together. Separately they cost ₹645.",
          "originalPrice": 645,
          "salePrice": 451,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-QP-VIII-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class VIII Units",
          "items": [
            {
              "tag": "Unit 1 · Semester 1",
              "title": "Wit and Wisdom",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VIII-U1",
              "subtitle": "Covers: The Wit that Won Hearts · A Concrete Example · Wisdom Paves the Way"
            },
            {
              "tag": "Unit 2 · Semester 1",
              "title": "Values and Dispositions",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VIII-U2",
              "subtitle": "Covers: A Tale of Valour · Somebody's Mother · Verghese Kurien - I Too Had A Dream"
            },
            {
              "tag": "Unit 3 · Semester 1",
              "title": "Mystery and Magic",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VIII-U3",
              "subtitle": "Covers: The Case of the Fifth Word · The Magic Brush of Dreams · Spectacular Wonders"
            },
            {
              "tag": "Unit 4 · Semester 2",
              "title": "Environment",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VIII-U4",
              "subtitle": "Covers: The Cherry Tree · Harvest Hymn · Waiting for the Rain"
            },
            {
              "tag": "Unit 5 · Semester 2",
              "title": "Science and Curiosity",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-VIII-U5",
              "subtitle": "Covers: Feathered Friend · Magnifying Glass · Bibha Chowdhuri"
            }
          ]
        }
      ]
    },
    {
      "id": "classix",
      "tabLabel": "Class IX",
      "heading": "Class IX",
      "introText": "Question papers, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹2007",
        "title": "Class IX Mega Pack: everything for the class",
        "description": "26 Lesson PPTs · 9 Worksheets · 9 Study Materials · 9 Question Papers. Separately they cost ₹5017.",
        "originalPrice": 5017,
        "salePrice": 3010,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-IX",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹348",
          "title": "Class IX Question Papers: Complete Pack",
          "description": "All 9 units together. Separately they cost ₹1161.",
          "originalPrice": 1161,
          "salePrice": 813,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-QP-IX-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class IX Units",
          "items": [
            {
              "tag": "Unit 1",
              "title": "The Fun They Had · The Road Not Taken",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U1"
            },
            {
              "tag": "Unit 2",
              "title": "The Sound of Music · Wind",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U2"
            },
            {
              "tag": "Unit 3",
              "title": "The Little Girl · Rain on the Roof",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U3"
            },
            {
              "tag": "Unit 4",
              "title": "A Truly Beautiful Mind · The Lake Isle of Innisfree",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U4"
            },
            {
              "tag": "Unit 5",
              "title": "The Snake and the Mirror · A Legend of the Northland",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U5"
            },
            {
              "tag": "Unit 6",
              "title": "My Childhood · No Men Are Foreign",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U6"
            },
            {
              "tag": "Unit 7",
              "title": "Reach for the Top · On Killing a Tree",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U7"
            },
            {
              "tag": "Unit 8",
              "title": "Kathmandu · A Slumber Did My Spirit Seal",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U8"
            },
            {
              "tag": "Unit 9",
              "title": "If I Were You",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-IX-U9"
            }
          ]
        }
      ]
    },
    {
      "id": "classx",
      "tabLabel": "Class X",
      "heading": "Class X",
      "introText": "Question papers, unit by unit. Each unit is ₹129. Buy the whole class and save 30%.",
      "megaPack": {
        "badge": "40% off · Save ₹1626",
        "title": "Class X Mega Pack: everything for the class",
        "description": "23 Lesson PPTs · 7 Worksheets · 7 Study Materials · 7 Question Papers. Separately they cost ₹4066.",
        "originalPrice": 4066,
        "salePrice": 2440,
        "buttonText": "Buy the Mega Pack",
        "paymentLink": "PASTE-LINK-MEGA-X",
        "isMega": true
      },
      "classBundles": [
        {
          "badge": "30% off · Save ₹271",
          "title": "Class X Question Papers: Complete Pack",
          "description": "All 7 units together. Separately they cost ₹903.",
          "originalPrice": 903,
          "salePrice": 632,
          "buttonText": "Buy the class pack",
          "paymentLink": "PASTE-LINK-QP-X-CLASS"
        }
      ],
      "units": [
        {
          "title": "Class X Units",
          "items": [
            {
              "tag": "Unit 1",
              "title": "A Letter to God · Dust of Snow",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-X-U1"
            },
            {
              "tag": "Unit 2",
              "title": "Nelson Mandela: Long Walk to Freedom · A Tiger in the Zoo",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-X-U2"
            },
            {
              "tag": "Unit 3",
              "title": "Two Stories about Flying · How to Tell Wild Animals · The Ball Poem",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-X-U3"
            },
            {
              "tag": "Unit 4",
              "title": "From the Diary of Anne Frank · Amanda!",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-X-U4"
            },
            {
              "tag": "Unit 5",
              "title": "Glimpses of India · The Trees",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-X-U5"
            },
            {
              "tag": "Unit 6",
              "title": "Madam Rides the Bus · The Tale of Custard the Dragon",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-X-U6"
            },
            {
              "tag": "Unit 7",
              "title": "The Sermon at Benares · Fire and Ice",
              "price": 129,
              "paymentLink": "PASTE-LINK-QP-X-U7"
            }
          ]
        }
      ]
    }
  ]
};

// Shared UI Components & Checkout Helper
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderBundleBanner(pack) {
  return `
    <div class="bundle-card ${pack.isMega ? 'mega' : ''}">
      <div class="bundle-badge">${escapeHtml(pack.badge)}</div>
      <div class="bundle-title">${escapeHtml(pack.title)}</div>
      <div class="bundle-desc">${escapeHtml(pack.description)}</div>
      <div class="bundle-footer">
        <div>
          <div class="price-old">₹${pack.originalPrice}</div>
          <div class="price-new">₹${pack.salePrice}</div>
        </div>
        <button class="btn-pill" onclick="openCheckout('${escapeHtml(pack.title)}', ${pack.salePrice}, '${escapeHtml(pack.paymentLink)}')">
          ${escapeHtml(pack.buttonText)}
        </button>
      </div>
    </div>
  `;
}

function renderProductItem(item, accentClass = 'accent-amber') {
  const fullTitle = `${item.tag}: ${item.title}`;
  return `
    <div class="product-card ${accentClass}">
      <div>
        <div class="product-tag">${escapeHtml(item.tag)}</div>
        <div class="product-title">${escapeHtml(item.title)}</div>
        ${item.subtitle ? `<div class="product-sub">${escapeHtml(item.subtitle)}</div>` : ''}
        ${item.formatBadge ? `<div class="product-format">${escapeHtml(item.formatBadge)}</div>` : ''}
      </div>
      <div class="product-right">
        <div class="product-price">₹${item.price}</div>
        <button class="btn-pill" style="padding: 9px 16px; font-size: 13px;" onclick="openCheckout('${escapeHtml(fullTitle)}', ${item.price}, '${escapeHtml(item.paymentLink)}')">
          Buy now
        </button>
      </div>
    </div>
  `;
}

function renderFreeSampleAndTrust() {
  return `
    <div class="grid-2" style="margin-top: 32px;">
      <div class="card card-strong" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <h3 style="color: var(--text-main); font-size: 21px; font-weight: 600; margin-bottom: 10px;">Not sure yet? Try a free sample</h3>
          <p style="color: var(--text-body); font-size: 15px; margin-bottom: 20px;">
            See the quality of our slides before you buy. Download one free lesson PPT and see how our slides work in your class.
          </p>
        </div>
        <div>
          <div style="display: flex; flex-wrap: wrap; gap: 10px;">
            <button class="btn-pill" onclick="openCheckout('Free Sample Lesson PPT', 0, '${PAYMENT_LINKS.freeSample}')">
              ⬇ Get the free sample
            </button>
            <button type="button" class="btn-outline-pill" onclick="shareRamanUniversal('whatsapp')">
              💬 Share with Friends
            </button>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 style="color: var(--text-main); font-size: 21px; font-weight: 600; margin-bottom: 14px;">Before you buy</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 14.5px; color: var(--text-body);">
          <li>✅ Files are emailed to the address you enter at payment, so check it carefully.</li>
          <li>✅ Payments are handled by Razorpay. We never see your card or UPI details.</li>
          <li>✅ Files are for your personal and classroom use only.</li>
          <li>✅ Digital files are not refundable after delivery, except in the cases listed in our refund policy.</li>
        </ul>
        <div style="margin-top: 14px;">
          <a href="policies.html" style="color: var(--gold); font-weight: 700; font-size: 14px;">
            Read full Terms, Privacy, Refund & Licence Policies →
          </a>
        </div>
      </div>
    </div>
  `;
}

function initModalAndToast() {
  if (!document.getElementById('ru-checkout-modal')) {
    const modalHtml = `
      <div id="ru-checkout-modal" class="modal-backdrop" onclick="if(event.target===this) closeCheckoutModal()">
        <div class="modal-box">
          <div class="modal-title">Checkout via WhatsApp</div>
          <div id="ru-modal-body" class="modal-body"></div>
          <div class="modal-actions">
            <button class="btn-outline-pill" onclick="closeCheckoutModal()">Cancel</button>
            <a id="ru-modal-wa-btn" href="#" target="_blank" rel="noopener" class="btn-pill">💬 Order on WhatsApp</a>
          </div>
        </div>
      </div>
      <div id="ru-toast" class="toast"></div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }
}

function openCheckout(itemTitle, price, link) {
  trackGaSelectItem(itemTitle, price);
  initModalAndToast();
  const trimmed = (link || '').trim();
  const isPlaceholder = !trimmed || trimmed.startsWith('PASTE-LINK-');

  if (!isPlaceholder) {
    window.open(trimmed, '_blank', 'noopener');
    return;
  }

  const priceLabel = price === 0 ? 'Free Sample' : `₹${price}`;
  const msg = encodeURIComponent(`Hello Raman Sir, I would like to get: ${itemTitle} (${priceLabel}).`);
  document.getElementById('ru-modal-body').innerHTML = `
    Online payment link for <strong>"${escapeHtml(itemTitle)}"</strong> (${priceLabel}) is being updated.<br><br>
    Tap below to request this file directly from Raman Sir on WhatsApp and receive it by email.
  `;
  document.getElementById('ru-modal-wa-btn').href = `https://wa.me/919959118123?text=${msg}`;
  document.getElementById('ru-checkout-modal').classList.add('open');
}

function closeCheckoutModal() {
  const m = document.getElementById('ru-checkout-modal');
  if (m) m.classList.remove('open');
}

function copyText(label, value) {
  initModalAndToast();
  navigator.clipboard.writeText(value).then(() => {
    const t = document.getElementById('ru-toast');
    t.textContent = `${label} copied`;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
  });
}

function shareRamanUniversal(mode = 'native') {
  const shareUrl = 'https://www.ramanuniversal.com/';
  const shareText = 'Check out Raman Universal English Hub by Raman Sir — ready-to-use Class VI–X Lesson PPTs, 25 Grammar Decks, Worksheets & Question Papers:';
  if (typeof window.gtag === 'function' && GOOGLE_ANALYTICS_ID && GOOGLE_ANALYTICS_ID !== 'G-XXXXXXXXXX') {
    window.gtag('event', 'share', { method: mode, content_type: 'website', item_id: shareUrl });
  }
  if (mode === 'whatsapp') {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank', 'noopener');
    return;
  }
  if (navigator.share) {
    navigator.share({
      title: 'Raman Universal · English Learning Hub',
      text: shareText,
      url: shareUrl
    }).catch(() => {});
  } else {
    copyText('Website link', shareUrl);
  }
}

document.addEventListener('DOMContentLoaded', initModalAndToast);



// ======================================================
// PAGE CONTROLLERS (Global functions so onclick handlers always work)
// ======================================================

// 1. HOME PAGE SAMPLE SLIDES & QUOTES CONTROLLER
const RU_DEFAULT_SAMPLE_SLIDES = [
  {
    slideNum: 1,
    badge: "CLASS X · ANIMATED LESSON PPT",
    mockupTag: "Unit 1 · Prose",
    mockupTitle: "A Letter to God — G.L. Fuentes",
    mockupPoints: [
      "Visual story summary & character map of Lencho",
      "Glossary with Telugu & English meanings + exam Q&A",
      "Ready-to-project animated classroom slides"
    ],
    title: "Class X Lesson PPTs — Animated & Classroom-Ready",
    description: "Every prose lesson and poem from Class VI to X explained visually with clear summaries, vocabulary, and board-exam questions.",
    ctaText: "Browse Lesson PPTs →",
    ctaHref: "catalog.html?type=ppts&class=4"
  },
  {
    slideNum: 2,
    badge: "GRAMMAR DECKS · 25 CHAPTERS",
    mockupTag: "Topic 8–12 · Tenses",
    mockupTitle: "The English Tense System: Visual Timeline",
    mockupPoints: [
      "Plain-English rules with everyday classroom examples",
      "Side-by-side comparison of Present, Past & Perfect forms",
      "Includes both editable PPT deck and printable PDF notes"
    ],
    title: "25 Complete Grammar Topics (PPT + PDF)",
    description: "Step-by-step visual grammar decks covering Parts of Speech, Tenses, Passive Voice, Reported Speech, Clauses, and more.",
    ctaText: "Explore Grammar Topics →",
    ctaHref: "grammar.html"
  },
  {
    slideNum: 3,
    badge: "CLASS VI · SPRING BLOOM PPTs",
    mockupTag: "Unit 1 · Fables & Folk Tales",
    mockupTitle: "A Bottle of Dew — Interactive Story Deck",
    mockupPoints: [
      "Engaging illustrations & moral takeaways for young learners",
      "Comprehension checks & textbook activity solutions",
      "Save 33% when buying the full 3-lesson Unit Pack (₹99)"
    ],
    title: "Class VI to VIII New Textbook PPTs",
    description: "Designed for Spring Bloom (Class VI), Honey Bloom (Class VII), and Blooming Minds (Class VIII)—only ₹49 per lesson.",
    ctaText: "View Class VI Slides →",
    ctaHref: "catalog.html?type=ppts&class=0"
  },
  {
    slideNum: 4,
    badge: "PRINTABLE PRACTICE SHEETS",
    mockupTag: "Unit-Wise Worksheets",
    mockupTitle: "Grammar & Reading Comprehension Worksheets",
    mockupPoints: [
      "Ready-to-print A4 practice sheets for classwork & homework",
      "Covers vocabulary, editing, cloze tests & creative writing",
      "Complete answer keys included for fast teacher correction"
    ],
    title: "Unit-Wise Printable Worksheets",
    description: "Save hours of typing and formatting—print structured practice worksheets for every unit across Class VI to X.",
    ctaText: "Browse Worksheets →",
    ctaHref: "catalog.html?type=worksheets"
  },
  {
    slideNum: 5,
    badge: "EXAM PREPARATION · QUESTION PAPERS",
    mockupTag: "Mission March SSC-2027",
    mockupTitle: "Exam-Style Unit Tests & Model Question Papers",
    mockupPoints: [
      "Aligned with latest AP SSC & school assessment blueprints",
      "Unseen passages, grammar section & creative discourses",
      "Buy individual units or save 40% with Class Mega Packs"
    ],
    title: "Study Materials & Exam Question Papers",
    description: "Complete revision guides and exam-pattern question papers to build student confidence before every test.",
    ctaText: "Shop Class Mega Packs (40% Off) →",
    ctaHref: "shop.html"
  }
];

let ruActiveSlides = [...RU_DEFAULT_SAMPLE_SLIDES];
let ruSampleIdx = 0;
let ruSampleTimer = null;
let ruSlidesProbed = false;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Probes assets/images/slide1 .. slide30 across png/jpg/jpeg/webp so any number of uploaded slides is detected automatically!
function probeAvailableSlideImages(maxSlides = 30) {
  if (ruSlidesProbed) return Promise.resolve(ruActiveSlides);
  const exts = ['png', 'jpg', 'jpeg', 'webp', 'PNG', 'JPG', 'JPEG'];

  function checkSingleSlide(num) {
    return new Promise(resolve => {
      let attempt = 0;
      function tryNextExt() {
        if (attempt >= exts.length) {
          resolve(null);
          return;
        }
        const url = `assets/images/slide${num}.${exts[attempt]}`;
        attempt++;
        const img = new Image();
        img.onload = () => resolve(url);
        img.onerror = tryNextExt;
        img.src = url;
      }
      tryNextExt();
    });
  }

  const checks = [];
  for (let i = 1; i <= maxSlides; i++) {
    checks.push(checkSingleSlide(i).then(url => ({ num: i, url })));
  }

  return Promise.all(checks).then(results => {
    ruSlidesProbed = true;
    const found = results.filter(r => r.url !== null);

    if (found.length > 0) {
      const builtSlides = found.map(item => {
        const meta = RU_DEFAULT_SAMPLE_SLIDES[(item.num - 1) % RU_DEFAULT_SAMPLE_SLIDES.length];
        return {
          ...meta,
          slideNum: item.num,
          resolvedUrl: item.url,
          badge: `SAMPLE SLIDE #${item.num} · RAMAN UNIVERSAL`,
          title: item.num <= RU_DEFAULT_SAMPLE_SLIDES.length
            ? meta.title
            : `Classroom Slide Sample #${item.num} — English Learning Hub`
        };
      });
      ruActiveSlides = shuffleArray(builtSlides);
    } else {
      ruActiveSlides = shuffleArray(RU_DEFAULT_SAMPLE_SLIDES);
    }
    ruSampleIdx = 0;
    return ruActiveSlides;
  });
}

function renderSampleSlide() {
  const stage = document.getElementById('sample-stage');
  const dots = document.getElementById('sample-dots');
  const counter = document.getElementById('sample-counter');
  if (!stage || !dots || !counter) return;

  const list = ruActiveSlides.length ? ruActiveSlides : RU_DEFAULT_SAMPLE_SLIDES;
  if (ruSampleIdx >= list.length) ruSampleIdx = 0;
  const s = list[ruSampleIdx];

  counter.textContent = `Random Sample ${ruSampleIdx + 1} of ${list.length}`;

  stage.style.opacity = 0.25;
  setTimeout(() => {
    const imgHtml = s.resolvedUrl
      ? `<img src="${s.resolvedUrl}" alt="${escapeHtml(s.title)}" />`
      : `<div class="slide-mockup" style="display: flex;">
          <div class="slide-mockup-top">
            <div class="slide-mockup-brand">
              <img src="assets/images/logo.png" alt="R" style="width: 20px; height: 20px;" />
              <span>RAMAN UNIVERSAL</span>
            </div>
            <span class="slide-mockup-tag">${escapeHtml(s.mockupTag)}</span>
          </div>
          <div class="slide-mockup-body">
            <div class="slide-mockup-heading">${escapeHtml(s.mockupTitle)}</div>
            <ul class="slide-mockup-points">
              ${s.mockupPoints.map(pt => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          </div>
          <div class="slide-mockup-footer">
            <span>Raman Sir · English Learning Hub</span>
            <span>Sample Slide Preview</span>
          </div>
        </div>`;

    stage.innerHTML = `
      <div class="sample-screen-frame">
        ${imgHtml}
      </div>

      <div class="sample-info-pane">
        <div class="sample-badge">🎲 ${escapeHtml(s.badge)}</div>
        <h2 class="sample-title">${escapeHtml(s.title)}</h2>
        <p class="sample-desc">${escapeHtml(s.description)}</p>
        <div style="display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="${s.ctaHref}" class="btn-pill">${escapeHtml(s.ctaText)}</a>
          <button type="button" class="btn-outline-pill" onclick="openCheckout('Free Sample Lesson PPT', 0, PAYMENT_LINKS.freeSample)">⬇ Free Sample PPT</button>
        </div>
      </div>
    `;
    stage.style.opacity = 1;
  }, 140);

  // Show up to 12 dots cleanly even if 20+ slides are uploaded
  const visibleDots = list.slice(0, 12);
  dots.innerHTML = visibleDots.map((_, i) =>
    `<button type="button" class="sample-dot ${i === (ruSampleIdx % visibleDots.length) ? 'active' : ''}" onclick="goToSampleSlide(${i})" aria-label="Slide ${i + 1}"></button>`
  ).join('');
}

window.nextSampleSlide = function() {
  const list = ruActiveSlides.length ? ruActiveSlides : RU_DEFAULT_SAMPLE_SLIDES;
  if (list.length <= 1) return;
  // Pick a random slide different from the current one!
  let nextIdx = ruSampleIdx;
  while (nextIdx === ruSampleIdx) {
    nextIdx = Math.floor(Math.random() * list.length);
  }
  ruSampleIdx = nextIdx;
  renderSampleSlide();
};

window.prevSampleSlide = function() {
  const list = ruActiveSlides.length ? ruActiveSlides : RU_DEFAULT_SAMPLE_SLIDES;
  ruSampleIdx = (ruSampleIdx - 1 + list.length) % list.length;
  renderSampleSlide();
};

window.goToSampleSlide = function(idx) {
  ruSampleIdx = idx;
  renderSampleSlide();
};

const RU_QUOTES = [
  { text: "Learn easily. Teach easily. Save time.", author: "Raman Sir" },
  { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
  { text: "The limits of my language mean the limits of my world.", author: "Ludwig Wittgenstein" },
  { text: "A teacher affects eternity; he can never tell where his influence stops.", author: "Henry Adams" },
  { text: "When the grammar is clear, the marks follow.", author: "Raman Sir" },
  { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B. B. King" }
];
let ruQuoteIdx = 0;
let ruActiveQuoteTimer = null;

function renderHomeQuote() {
  const qText = document.getElementById('quote-text');
  const qAuthor = document.getElementById('quote-author');
  const qDots = document.getElementById('quote-dots');
  if (!qText || !qAuthor || !qDots) return;

  qText.style.opacity = 0;
  setTimeout(() => {
    qText.textContent = RU_QUOTES[ruQuoteIdx].text;
    qAuthor.textContent = `— ${RU_QUOTES[ruQuoteIdx].author}`;
    qText.style.opacity = 1;
  }, 160);
  qDots.innerHTML = RU_QUOTES.map((_, i) => `<span class="quote-dot ${i === ruQuoteIdx ? 'active' : ''}"></span>`).join('');
}

window.nextHomeQuote = function() {
  ruQuoteIdx = (ruQuoteIdx + 1) % RU_QUOTES.length;
  renderHomeQuote();
};

function initHomePage() {
  if (ruActiveQuoteTimer) clearInterval(ruActiveQuoteTimer);
  if (ruSampleTimer) clearInterval(ruSampleTimer);

  const carousel = document.getElementById('sample-carousel');
  if (carousel) {
    probeAvailableSlideImages(30).then(() => {
      renderSampleSlide();
      if (ruSampleTimer) clearInterval(ruSampleTimer);
      ruSampleTimer = setInterval(window.nextSampleSlide, 4500);
    });
    carousel.onmouseenter = () => { if (ruSampleTimer) clearInterval(ruSampleTimer); };
    carousel.onmouseleave = () => {
      if (ruSampleTimer) clearInterval(ruSampleTimer);
      ruSampleTimer = setInterval(window.nextSampleSlide, 4500);
    };
  }

  const card = document.getElementById('quote-card');
  if (card) {
    card.onclick = window.nextHomeQuote;
    renderHomeQuote();
    ruActiveQuoteTimer = setInterval(window.nextHomeQuote, 5000);
  }
}

// 2. SHOP OVERVIEW PAGE CONTROLLER
function initShopPage() {
  const megaContainer = document.getElementById('mega-packs-container');
  const trustContainer = document.getElementById('trust-container');
  if (megaContainer) {
    megaContainer.innerHTML = SHOP_CATALOG.allMegaPacks.map(renderBundleBanner).join('');
  }
  if (trustContainer) {
    trustContainer.innerHTML = renderFreeSampleAndTrust();
  }
}

// 3. CLASS CATALOG PAGE CONTROLLER (Lesson PPTs, Worksheets, Study Materials, Question Papers)
let ruCatalogType = 'ppts';
let ruSelectedClassIdx = 0;

const RU_CATALOG_CONFIGS = {
  ppts: {
    pageTitle: 'Lesson PPTs',
    eyebrow: 'LESSON PPTS',
    accentClass: 'accent-sky',
    headline: 'Class-wise lesson PPTs. Buy one lesson or the full unit.',
    subheadline: 'Class VI to VIII: ₹49 per lesson, or ₹99 for a 3-lesson unit. Class IX and X: ₹59 per lesson, with 30% off on every pack.',
    classes: SHOP_CATALOG.lessonPptClasses
  },
  worksheets: {
    pageTitle: 'Worksheets',
    eyebrow: 'WORKSHEETS',
    accentClass: 'accent-emerald',
    headline: 'Worksheets, unit by unit. Buy one unit or the whole class.',
    subheadline: 'Each unit is ₹129. Buy a whole class and save 30%. Files arrive in your email right after payment.',
    classes: SHOP_CATALOG.worksheetClasses
  },
  materials: {
    pageTitle: 'Study Materials',
    eyebrow: 'STUDY MATERIALS',
    accentClass: 'accent-violet',
    headline: 'Study Materials, unit by unit. Buy one unit or the whole class.',
    subheadline: 'Each unit is ₹129. Buy a whole class and save 30%. Files arrive in your email right after payment.',
    classes: SHOP_CATALOG.studyMaterialClasses
  },
  papers: {
    pageTitle: 'Question Papers',
    eyebrow: 'QUESTION PAPERS',
    accentClass: 'accent-coral',
    headline: 'Question Papers, unit by unit. Buy one unit or the whole class.',
    subheadline: 'Each unit is ₹129. Buy a whole class and save 30%. Files arrive in your email right after payment.',
    classes: SHOP_CATALOG.questionPaperClasses
  }
};

window.selectCatalogClass = function(idx) {
  ruSelectedClassIdx = idx;
  renderCatalogView();
};

function renderCatalogView() {
  const cfg = RU_CATALOG_CONFIGS[ruCatalogType] || RU_CATALOG_CONFIGS.ppts;
  if (isNaN(ruSelectedClassIdx) || ruSelectedClassIdx < 0 || ruSelectedClassIdx >= cfg.classes.length) {
    ruSelectedClassIdx = 0;
  }

  const pillsEl = document.getElementById('class-pills');
  const contentEl = document.getElementById('class-content');
  if (!pillsEl || !contentEl) return;

  pillsEl.innerHTML = cfg.classes.map((c, i) => `
    <button type="button" class="btn-outline-pill ${i === ruSelectedClassIdx ? 'active' : ''}" onclick="selectCatalogClass(${i})">
      ${escapeHtml(c.tabLabel)}
    </button>
  `).join('');

  const cur = cfg.classes[ruSelectedClassIdx];
  const allTopBundles = [cur.megaPack, ...cur.classBundles];

  let html = `
    <div style="display: flex; align-items: baseline; gap: 10px; margin-bottom: 6px;">
      <h2 style="color: var(--gold); font-size: 30px; font-weight: 600;">${escapeHtml(cur.heading)}</h2>
      ${cur.bookSubtitle ? `<span style="color: var(--text-muted); font-size: 17px; font-weight: 700;">· ${escapeHtml(cur.bookSubtitle)}</span>` : ''}
    </div>
    <p style="color: var(--text-body); font-size: 15px; margin-bottom: 22px;">${escapeHtml(cur.introText)}</p>

    <div class="${allTopBundles.length > 1 ? 'grid-2' : ''}">
      ${allTopBundles.map(renderBundleBanner).join('')}
    </div>
  `;

  cur.units.forEach(unit => {
    html += `<div style="margin-top: 28px;">`;
    if (unit.sectionHeader) {
      html += `<div class="section-pill">${escapeHtml(unit.sectionHeader)}</div>`;
    }
    html += `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
        <h3 style="color: var(--text-main); font-size: 21px; font-weight: 600;">${escapeHtml(unit.title)}</h3>
        ${unit.semesterTag ? `<span style="color: var(--text-muted); font-size: 13.5px; font-weight: 600;">${escapeHtml(unit.semesterTag)}</span>` : ''}
      </div>
    `;
    if (unit.unitPack) {
      html += renderBundleBanner(unit.unitPack);
    }
    const itemAccent = cfg.accentClass || 'accent-amber';
    html += `<div class="grid-2">` + unit.items.map(it => renderProductItem(it, itemAccent)).join('') + `</div>`;
    html += `</div>`;
  });

  contentEl.innerHTML = html;
}

function initCatalogPage(searchStr) {
  const params = new URLSearchParams(searchStr || window.location.search);
  ruCatalogType = params.get('type') || 'ppts';
  ruSelectedClassIdx = parseInt(params.get('class') || '0', 10);

  const cfg = RU_CATALOG_CONFIGS[ruCatalogType] || RU_CATALOG_CONFIGS.ppts;
  document.title = `${cfg.pageTitle} · Raman Universal`;
  const bc = document.querySelector('.top-bar-breadcrumb');
  if (bc) bc.textContent = cfg.pageTitle.toUpperCase();
  const eb = document.getElementById('cat-eyebrow');
  if (eb) eb.textContent = cfg.eyebrow;
  const hl = document.getElementById('cat-headline');
  if (hl) hl.textContent = cfg.headline;
  const sh = document.getElementById('cat-subheadline');
  if (sh) sh.textContent = cfg.subheadline;
  const tr = document.getElementById('trust-container');
  if (tr) tr.innerHTML = renderFreeSampleAndTrust();

  renderCatalogView();
}

// 4. GRAMMAR SHOP PAGE CONTROLLER
window.renderGrammarTopicsList = function(query = '') {
  const listEl = document.getElementById('topics-list');
  if (!listEl) return;
  const q = query.trim().toLowerCase();
  const filtered = SHOP_CATALOG.grammarTopics.filter(t =>
    !q ||
    t.title.toLowerCase().includes(q) ||
    (t.subtitle && t.subtitle.toLowerCase().includes(q)) ||
    t.tag.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    listEl.innerHTML = `<p style="color: var(--text-muted); padding: 24px 0;">No grammar topic matched your search.</p>`;
    return;
  }
  listEl.innerHTML = filtered.map(t => renderProductItem(t, 'accent-amber')).join('');
};

function initGrammarPage() {
  const count = SHOP_CATALOG.grammarTopics.length;
  const unitPrice = count > 0 ? SHOP_CATALOG.grammarTopics[0].price : 59;

  document.title = `Grammar Topics (${count}) · Raman Universal`;
  const bc = document.querySelector('.top-bar-breadcrumb');
  if (bc) bc.textContent = `GRAMMAR TOPICS (${count})`;

  const sub = document.querySelector('.page-subheadline');
  if (sub) {
    sub.textContent = `${count} topics, one for every chapter of the grammar course. Each topic comes as a PPT and a PDF (₹${unitPrice} each), or save 40% with the Complete Pack. Files arrive in your email right after payment.`;
  }

  const searchEl = document.getElementById('grammar-search');
  if (searchEl) {
    searchEl.placeholder = `🔍 Search ${count} grammar topics (e.g. Tenses, Passive, Modals)...`;
    searchEl.oninput = (e) => window.renderGrammarTopicsList(e.target.value);
  }

  const packBox = document.getElementById('complete-pack-box');
  if (packBox && SHOP_CATALOG.grammarCompletePack) {
    packBox.innerHTML = renderBundleBanner(SHOP_CATALOG.grammarCompletePack);
  }
  const tr = document.getElementById('trust-container');
  if (tr) tr.innerHTML = renderFreeSampleAndTrust();
  window.renderGrammarTopicsList('');
}

// 5. INTERACTIVE QUIZZES CONTROLLER (Nouns Quiz & Pronouns Quiz)
const RU_QUIZ_BANKS = {
  nouns: {
    backHref: 'nouns.html',
    questions: [
      { question: "Identify the noun:", sentence: "Raman Sir teaches English.", options: ["teaches", "Raman Sir", "quickly"], answer: "Raman Sir", explanation: "'Raman Sir' is a noun because it is the name of a person." },
      { question: "Identify the noun:", sentence: "The tiger lives in the forest.", options: ["lives", "tiger", "forest"], answer: "tiger", explanation: "'Tiger' is a noun because it is the name of an animal." },
      { question: "Identify the noun:", sentence: "Honesty is the best policy.", options: ["best", "Honesty", "policy"], answer: "Honesty", explanation: "'Honesty' is an abstract noun because it names an idea." },
      { question: "Identify the noun:", sentence: "Vijayawada is a beautiful city.", options: ["beautiful", "Vijayawada", "city"], answer: "Vijayawada", explanation: "'Vijayawada' is a noun because it is the name of a place." },
      { question: "Identify the noun:", sentence: "The students completed their homework.", options: ["students", "completed", "their"], answer: "students", explanation: "'Students' is a noun because it names a group of people." }
    ]
  },
  pronouns: {
    backHref: 'pronouns.html',
    questions: [
      { question: "Identify the pronoun:", sentence: "He is reading a book.", options: ["He", "reading", "book"], answer: "He", explanation: "'He' is a pronoun because it is used in place of a noun." },
      { question: "Identify the pronoun:", sentence: "They are playing cricket.", options: ["playing", "They", "cricket"], answer: "They", explanation: "'They' is a pronoun because it is used in place of the names of people." },
      { question: "Identify the pronoun:", sentence: "She teaches English.", options: ["She", "English", "teaches"], answer: "She", explanation: "'She' is a personal pronoun used in place of a female person's name." },
      { question: "Identify the pronoun:", sentence: "We study every day.", options: ["study", "day", "We"], answer: "We", explanation: "'We' is a personal pronoun used by a speaker to refer to himself or herself and others." },
      { question: "Identify the pronoun:", sentence: "I am happy.", options: ["happy", "am", "I"], answer: "I", explanation: "'I' is a personal pronoun used by a speaker to refer to himself or herself." }
    ]
  }
};

let ruActiveQuizKey = 'nouns';
let ruQuizSelected = {};
let ruQuizSubmitted = false;

window.selectQuizOption = function(idx, val) {
  ruQuizSelected[idx] = val;
};

window.submitActiveQuiz = function() {
  ruQuizSubmitted = true;
  renderActiveQuiz();
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
};

window.resetActiveQuiz = function() {
  ruQuizSelected = {};
  ruQuizSubmitted = false;
  renderActiveQuiz();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

function renderActiveQuiz() {
  const bank = RU_QUIZ_BANKS[ruActiveQuizKey];
  const container = document.getElementById('quiz-container');
  const actions = document.getElementById('quiz-actions');
  if (!bank || !container || !actions) return;

  let score = 0;
  if (ruQuizSubmitted) {
    bank.questions.forEach((q, i) => {
      if (ruQuizSelected[i] === q.answer) score++;
    });
  }

  const qAccents = ['accent-amber', 'accent-sky', 'accent-emerald', 'accent-violet', 'accent-coral'];
  container.innerHTML = bank.questions.map((q, idx) => {
    const isCorrect = ruQuizSelected[idx] === q.answer;
    const qAcc = qAccents[idx % qAccents.length];
    return `
      <div class="card vibrant-card ${qAcc}">
        <div style="color: var(--gold); font-size: 19px; font-weight: 600; margin-bottom: 8px;">Question ${idx + 1}</div>
        <div style="color: var(--text-main); font-size: 18px; margin-bottom: 6px;">${q.question}</div>
        <div style="color: var(--text-body); font-size: 16.5px; margin-bottom: 14px;">"${q.sentence}"</div>
        ${q.options.map(opt => `
          <label class="quiz-option">
            <input type="radio" name="q_${idx}" value="${opt}"
              ${ruQuizSelected[idx] === opt ? 'checked' : ''}
              ${ruQuizSubmitted ? 'disabled' : ''}
              onchange="selectQuizOption(${idx}, '${opt}')" />
            <span>${opt}</span>
          </label>
        `).join('')}
        ${ruQuizSubmitted ? `
          <div style="margin-top: 14px; padding: 14px; background: var(--recessed); border-radius: 14px; border: 1px solid var(--border);">
            <div style="color: ${isCorrect ? 'var(--success)' : 'var(--danger)'}; font-size: 17px; font-weight: 600; margin-bottom: 6px;">
              ${isCorrect ? '✅ Correct' : '❌ Wrong'}
            </div>
            <div style="color: var(--text-main); font-size: 14.5px; margin-bottom: 4px;">Your Answer: ${ruQuizSelected[idx] || 'Not Answered'}</div>
            <div style="color: var(--gold); font-size: 14.5px; font-weight: 700; margin-bottom: 6px;">Correct Answer: ${q.answer}</div>
            <div style="color: var(--text-body); font-size: 14px;">${q.explanation}</div>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  if (!ruQuizSubmitted) {
    actions.innerHTML = `<button type="button" class="btn-pill" style="padding: 15px 34px; font-size: 16px;" onclick="submitActiveQuiz()">📋 Submit Test</button>`;
  } else {
    const remark = score === bank.questions.length ? '🌟 Excellent Work!' : score >= 3 ? '👏 Good Job!' : '📚 Keep Practising!';
    actions.innerHTML = `
      <div class="card card-strong" style="text-align: center; max-width: 560px;">
        <div style="color: var(--gold); font-size: 26px; font-weight: 600; margin-bottom: 10px;">🏆 QUIZ RESULT</div>
        <div style="color: var(--text-main); font-size: 22px; margin-bottom: 10px;">Score : ${score} / ${bank.questions.length}</div>
        <div style="color: var(--success); font-size: 20px; font-weight: 600; margin-bottom: 20px;">${remark}</div>
        <div style="display: flex; justify-content: center; gap: 14px;">
          <button type="button" class="btn-pill" onclick="resetActiveQuiz()">Try Again</button>
          <a href="${bank.backHref}" class="btn-outline-pill">Back to Lesson</a>
        </div>
      </div>
    `;
  }
}

function initQuizPage(key) {
  ruActiveQuizKey = key;
  ruQuizSelected = {};
  ruQuizSubmitted = false;
  renderActiveQuiz();
}

// 6. CONTACT FORM CONTROLLER
function initContactPage() {
  const form = document.getElementById('wa-contact-form');
  if (!form) return;
  form.onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const topic = document.getElementById('c-topic').value;
    const msg = document.getElementById('c-msg').value.trim();

    const text = encodeURIComponent(
      `Hello Raman Sir,\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\n${msg}`
    );
    window.open(`https://wa.me/919959118123?text=${text}`, '_blank', 'noopener');
  };
}

function runControllerForRoute(routeObj) {
  const f = routeObj.file;
  if (f === 'index.html') initHomePage();
  else if (f === 'shop.html') initShopPage();
  else if (f === 'catalog.html') initCatalogPage(routeObj.search);
  else if (f === 'grammar.html') initGrammarPage();
  else if (f === 'nouns-quiz.html') initQuizPage('nouns');
  else if (f === 'pronouns-quiz.html') initQuizPage('pronouns');
  else if (f === 'contact.html') initContactPage();
}

// ======================================================
// PERSISTENT SIDEBAR NAVIGATION MENU
// ======================================================
function renderSidebarNavigation() {
  const sidebarHtml = `
    <div id="ru-sidebar-overlay" class="sidebar-overlay" onclick="toggleSidebar(false)"></div>
    <aside id="ru-sidebar" class="sidebar-drawer" aria-label="Main Navigation">
      <!-- Top Brand Card -->
      <a href="index.html" class="sidebar-brand-box">
        <div class="sidebar-logo">
          <img src="assets/images/logo.png" alt="Raman Universal Logo" style="width: 38px; height: 38px; object-fit: contain;" />
        </div>
        <div class="sidebar-brand-title">Raman Universal</div>
      </a>

      <!-- Search Input -->
      <div class="sidebar-search-wrap">
        <span class="sidebar-search-icon">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </span>
        <input type="text" id="ru-menu-search" class="sidebar-search-input" placeholder="Search the menu" oninput="filterSidebarMenu(this.value)" />
      </div>

      <!-- EXPLORE Section -->
      <div class="sidebar-section-label" data-section="explore">EXPLORE</div>
      <nav class="sidebar-nav-list" data-section="explore">
        <a href="index.html" class="sidebar-link" data-label="home welcome">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/>
          </svg>
          <span>Home</span>
        </a>

        <a href="about.html" class="sidebar-link" data-label="about raman sir educator">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span>About Raman Sir</span>
        </a>
      </nav>

      <!-- SHOP Section -->
      <div class="sidebar-section-label" data-section="shop">SHOP</div>
      <nav class="sidebar-nav-list" data-section="shop">
        <a href="shop.html" class="sidebar-link" data-label="all materials shop mega packs 40% off">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 7h12l1 13H5L6 7z"/>
            <path d="M9 7V5a3 3 0 0 1 6 0v2"/>
          </svg>
          <span>All materials</span>
          <span class="sidebar-pill-badge">40% off</span>
        </a>

        <a href="catalog.html?type=ppts" class="sidebar-link" data-label="lesson ppts slides class vi vii viii ix x">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <polygon points="10 7 15 10 10 13 10 7"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          <span>Lesson PPTs</span>
        </a>

        <a href="grammar.html" class="sidebar-link" data-label="grammar topics nouns pronouns quizzes">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          <span>Grammar Topics</span>
        </a>

        <a href="catalog.html?type=worksheets" class="sidebar-link" data-label="worksheets practice sheets">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="8" y1="13" x2="16" y2="13"/>
            <line x1="8" y1="17" x2="13" y2="17"/>
          </svg>
          <span>Worksheets</span>
        </a>

        <a href="catalog.html?type=materials" class="sidebar-link" data-label="study materials notes guides">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10L12 5 2 10l10 5 10-5z"/>
            <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>
          </svg>
          <span>Study Materials</span>
        </a>

        <a href="catalog.html?type=papers" class="sidebar-link" data-label="question papers exam tests">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="2" width="16" height="20" rx="2"/>
            <line x1="8" y1="7" x2="16" y2="7"/>
            <line x1="8" y1="11" x2="16" y2="11"/>
            <line x1="8" y1="15" x2="12" y2="15"/>
          </svg>
          <span>Question Papers</span>
        </a>
      </nav>

      <!-- SUPPORT Section -->
      <div class="sidebar-section-label" data-section="support">SUPPORT</div>
      <nav class="sidebar-nav-list" data-section="support">
        <a href="dashboard.html" class="sidebar-link" data-label="hub dashboard overview">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="14" width="7" height="7" rx="1"/>
            <rect x="3" y="14" width="7" height="7" rx="1"/>
          </svg>
          <span>Hub Dashboard</span>
        </a>

        <a href="contact.html" class="sidebar-link" data-label="contact faq help support">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span>Contact &amp; FAQ</span>
        </a>

        <a href="policies.html" class="sidebar-link" data-label="policies terms privacy refund licence">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <span>Policies</span>
        </a>

        <a href="#share" class="sidebar-link" data-label="share whatsapp friends invite" onclick="event.preventDefault(); toggleSidebar(false); shareRamanUniversal('whatsapp');">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          <span>Share with Friends</span>
        </a>
      </nav>

      <!-- APPEARANCE / DAY & NIGHT THEME SWITCHER -->
      <div class="theme-switcher-box">
        <div class="sidebar-section-label" style="margin-top: 0;">APPEARANCE</div>
        <div class="theme-toggle-group" role="group" aria-label="Theme Switcher">
          <button type="button" id="ru-theme-day" class="theme-btn" onclick="setAppTheme('day')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
            <span>Day</span>
          </button>
          <button type="button" id="ru-theme-night" class="theme-btn" onclick="setAppTheme('night')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
            <span>Night</span>
          </button>
        </div>
      </div>
    </aside>
  `;

  const layout = document.createElement('div');
  layout.className = 'app-layout';

  const contentArea = document.createElement('div');
  contentArea.className = 'main-content-area';

  while (document.body.firstChild) {
    contentArea.appendChild(document.body.firstChild);
  }

  layout.innerHTML = sidebarHtml;
  layout.appendChild(contentArea);
  document.body.appendChild(layout);
  updateThemeButtonsUI();

  const appBarInner = contentArea.querySelector('.top-bar-left');
  if (appBarInner) {
    const btn = document.createElement('button');
    btn.className = 'mobile-menu-btn';
    btn.setAttribute('aria-label', 'Open Menu');
    btn.innerHTML = '☰';
    btn.onclick = () => toggleSidebar(true);
    appBarInner.insertBefore(btn, appBarInner.firstChild);
  }
}

function toggleSidebar(open) {
  const sidebar = document.getElementById('ru-sidebar');
  const overlay = document.getElementById('ru-sidebar-overlay');
  if (!sidebar || !overlay) return;
  sidebar.classList.toggle('open', open);
  overlay.classList.toggle('open', open);
}

function filterSidebarMenu(query) {
  const q = (query || '').trim().toLowerCase();
  const links = document.querySelectorAll('#ru-sidebar .sidebar-link');
  links.forEach(link => {
    const text = (link.textContent + ' ' + (link.dataset.label || '')).toLowerCase();
    link.style.display = !q || text.includes(q) ? 'flex' : 'none';
  });

  ['explore', 'shop', 'support'].forEach(sec => {
    const nav = document.querySelector(`#ru-sidebar .sidebar-nav-list[data-section="${sec}"]`);
    const label = document.querySelector(`#ru-sidebar .sidebar-section-label[data-section="${sec}"]`);
    if (nav && label) {
      const anyVisible = Array.from(nav.querySelectorAll('.sidebar-link')).some(a => a.style.display !== 'none');
      label.style.display = anyVisible ? 'block' : 'none';
      nav.style.display = anyVisible ? 'flex' : 'none';
    }
  });
}


// ======================================================
// INSTANT IN-MEMORY SPA VIEW ROUTER
// ======================================================
const RU_PAGE_VIEWS = {"about.html": {"title": "About Raman Sir · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <!-- Wide Educator Profile Banner -->\n    <section class=\"web-hero\" style=\"margin-bottom: 36px;\">\n      <div>\n        <div class=\"web-hero-eyebrow\">ABOUT THE EDUCATOR</div>\n        <h1 class=\"web-hero-title\">Inspiring Minds.<br /><span>Empowering Learners.</span></h1>\n        <p class=\"web-hero-desc\" style=\"margin-bottom: 14px;\">\n          Welcome to Raman Universal English Hub. My mission is to help students learn English easily and confidently.\n        </p>\n        <p class=\"web-hero-desc\" style=\"margin-bottom: 0;\">\n          Through worksheets, lesson PPTs, grammar notes, study materials, question papers, YouTube lessons, and mobile applications, I aim to support learners across India. Raman Universal was created with the vision of making English learning simple, effective, and enjoyable.\n        </p>\n      </div>\n\n      <div class=\"web-hero-profile\">\n        <div class=\"avatar-ring\">\n          <div class=\"avatar-inner\">\n            <img src=\"assets/images/raman_sir.png\" alt=\"Raman Sir\" onerror=\"this.style.display='none'; this.parentElement.innerHTML='👤';\" />\n          </div>\n        </div>\n        <h2 class=\"hero-name\">Raman Sir</h2>\n        <div class=\"role-pill\">RESOURCE PERSON IN ENGLISH</div>\n        <div class=\"hero-location\">📍 Vijayawada, Andhra Pradesh</div>\n      </div>\n    </section>\n\n    <!-- How I Teach (3-Column Grid) -->\n    <section class=\"section-block\">\n      <div class=\"eyebrow\">HOW I TEACH</div>\n      <h2 class=\"page-headline\" style=\"font-size: 26px; margin-bottom: 20px;\">Three things I hold on to in every lesson</h2>\n\n      <div class=\"grid-3\">\n        <div class=\"card vibrant-card accent-amber\">\n          <div class=\"principle-title\">Real knowledge, not only marks</div>\n          <div class=\"principle-body\">\n            Marks matter, but I want my students to really understand English grammar and carry it into life. When the grammar is clear, the marks follow.\n          </div>\n        </div>\n\n        <div class=\"card vibrant-card accent-sky\">\n          <div class=\"principle-title\">Simple first</div>\n          <div class=\"principle-body\">\n            Every rule starts with a plain explanation and an everyday example. Hard terms come only after the idea is clear.\n          </div>\n        </div>\n\n        <div class=\"card vibrant-card accent-emerald\">\n          <div class=\"principle-title\">Respect the teacher’s time</div>\n          <div class=\"principle-body\">\n            I know how many hours teachers spend making slides and worksheets. These materials are ready to use, so that time goes back to teaching.\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- Connect with Raman Universal (2 x 2 + 1 Grid) -->\n    <section class=\"section-block\">\n      <div class=\"eyebrow\" style=\"margin-bottom: 16px;\">CONNECT WITH RAMAN UNIVERSAL</div>\n            <div class=\"grid-2\">\n        <div class=\"contact-card vibrant-card accent-violet\">\n          <a href=\"https://www.ramanuniversal.com/\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">🌐</div>\n            <div>\n              <div class=\"contact-label\">OFFICIAL WEBSITE</div>\n              <div class=\"contact-val\">www.ramanuniversal.com</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('Official Website', 'www.ramanuniversal.com')\">Copy</button>\n        </div>\n\n        <div class=\"contact-card vibrant-card accent-coral\">\n          <a href=\"https://www.youtube.com/@RUEnglishGrammar\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">▶️</div>\n            <div>\n              <div class=\"contact-label\">YOUTUBE CHANNEL</div>\n              <div class=\"contact-val\">@RUEnglishGrammar</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('YouTube Channel', '@RUEnglishGrammar')\">Copy</button>\n        </div>\n\n        <div class=\"contact-card vibrant-card accent-sky\">\n          <a href=\"mailto:d.ramanarasimha.rao@gmail.com\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">✉️</div>\n            <div>\n              <div class=\"contact-label\">EMAIL</div>\n              <div class=\"contact-val\">d.ramanarasimha.rao@gmail.com</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('Email', 'd.ramanarasimha.rao@gmail.com')\">Copy</button>\n        </div>\n\n        <div class=\"contact-card vibrant-card accent-emerald\">\n          <a href=\"https://wa.me/919959118123\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">💬</div>\n            <div>\n              <div class=\"contact-label\">WHATSAPP</div>\n              <div class=\"contact-val\">+91 9959118123</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('WhatsApp', '+91 9959118123')\">Copy</button>\n        </div>\n\n        <div class=\"contact-card contact-card-full vibrant-card accent-amber\">\n          <a href=\"https://maps.google.com/?q=Vijayawada,Andhra+Pradesh,India\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">📍</div>\n            <div>\n              <div class=\"contact-label\">ADDRESS</div>\n              <div class=\"contact-val\">Raman Universal English Hub, Vijayawada, Andhra Pradesh, India</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('Address', 'Raman Universal English Hub, Vijayawada, Andhra Pradesh, India')\">Copy</button>\n        </div>\n      </div>\n    </section>\n\n    <!-- Motivational Banner -->\n    <footer class=\"site-footer\" style=\"background: var(--footer-grad); border-radius: 22px; padding: 36px 24px;\">\n      <div style=\"color: var(--gold); font-size: 28px; margin-bottom: 12px;\">✨</div>\n      <div style=\"color: var(--text-main); font-size: 24px; font-weight: 600; letter-spacing: 2.5px;\">\n        LEARN EASILY. <span style=\"color: var(--gold);\">TEACH EASILY.</span> SAVE TIME.\n      </div>\n      <hr style=\"width: 120px; border: none; border-top: 1px solid var(--gold); margin: 18px auto 14px;\" />\n      <div style=\"color: var(--text-muted); font-size: 12.5px; letter-spacing: 2px;\">RAMAN UNIVERSAL ENGLISH HUB</div>\n    </footer>\n  </main>"}, "catalog.html": {"title": "Class Catalog · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\" id=\"cat-eyebrow\">LESSON PPTS</div>\n    <h1 class=\"page-headline\" id=\"cat-headline\">Class-wise lesson PPTs. Buy one lesson or the full unit.</h1>\n    <p class=\"page-subheadline\" id=\"cat-subheadline\">\n      Class VI to VIII: ₹49 per lesson, or ₹99 for a 3-lesson unit. Class IX and X: ₹59 per lesson, with 30% off on every pack.\n    </p>\n\n    <!-- Class VI to X Selector Pills -->\n    <div class=\"pill-bar\" id=\"class-pills\"></div>\n\n    <!-- Selected Class Content -->\n    <div id=\"class-content\"></div>\n\n    <!-- Trust & Free Sample -->\n    <div id=\"trust-container\"></div>\n  </main>"}, "contact.html": {"title": "Contact &amp; FAQ · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">SUPPORT</div>\n    <h1 class=\"page-headline\" style=\"margin-bottom: 24px;\">Questions about an order or a material? Write to us.</h1>\n\n    <div class=\"grid-2\" style=\"align-items: start;\">\n      <!-- Send a Message Form -> WhatsApp -->\n      <section class=\"card card-strong\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 16px;\">Send a message</h2>\n        <form id=\"wa-contact-form\">\n          <input type=\"text\" id=\"c-name\" class=\"form-control\" placeholder=\"Your name\" required />\n          <input type=\"email\" id=\"c-email\" class=\"form-control\" placeholder=\"Email address used to buy\" required />\n          <select id=\"c-topic\" class=\"form-control\">\n            <option value=\"I did not receive my files\">I did not receive my files</option>\n            <option value=\"A question about a material\">A question about a material</option>\n            <option value=\"School or bulk licence\">School or bulk licence</option>\n            <option value=\"Refund request\">Refund request</option>\n            <option value=\"Something else\">Something else</option>\n          </select>\n          <textarea id=\"c-msg\" class=\"form-control\" rows=\"4\" placeholder=\"Tell us how we can help\" required></textarea>\n          <button type=\"submit\" class=\"btn-pill\" style=\"width: 100%; padding: 14px; font-size: 15.5px;\">\n            💬 Send via WhatsApp\n          </button>\n        </form>\n      </section>\n\n      <!-- Common Questions -->\n      <section>\n        <div class=\"eyebrow\" style=\"margin-bottom: 12px;\">COMMON QUESTIONS</div>\n\n        <details class=\"faq-item\" open>\n          <summary>I paid but did not get my files. What should I do?</summary>\n          <p>\n            First look in your spam or promotions folder. If nothing arrives within 24 hours, write to us with the email address you used and your Razorpay payment reference, and we will send the files again.\n          </p>\n        </details>\n\n        <details class=\"faq-item\">\n          <summary>Which payment methods can I use?</summary>\n          <p>\n            UPI, debit and credit cards, and net banking, all handled securely by Razorpay.\n          </p>\n        </details>\n\n        <details class=\"faq-item\">\n          <summary>Can I use the files for my whole school?</summary>\n          <p>\n            A normal purchase is for one teacher or student. If several teachers or sections will use the files, please write to us about a school licence first.\n          </p>\n        </details>\n\n        <details class=\"faq-item\">\n          <summary>Can I get a refund?</summary>\n          <p>\n            Digital files are not refundable after delivery, except for missing, duplicate-charged, or damaged files.\n          </p>\n        </details>\n      </section>\n    </div>\n  </main>"}, "dashboard.html": {"title": "Hub Dashboard · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <section class=\"card card-strong\" style=\"background: var(--hero-grad); padding: 32px 36px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; margin-bottom: 32px;\">\n      <div style=\"max-width: 720px;\">\n        <div class=\"eyebrow\">ENGLISH HUB STORE</div>\n        <h1 style=\"color: var(--text-main); font-size: 30px; font-weight: 600; margin-bottom: 8px;\">Class VI to X Digital Materials &amp; Grammar Hub</h1>\n        <p style=\"color: var(--text-body); font-size: 15.5px;\">\n          Lesson PPTs, 25 Grammar Decks, Printable Worksheets &amp; Question Papers delivered straight to your email right after checkout.\n        </p>\n      </div>\n      <a href=\"shop.html\" class=\"btn-pill\" style=\"padding: 14px 26px; font-size: 15px;\">\n        🏷️ Shop Class Mega Packs (40% Off)\n      </a>\n    </section>\n\n    <div class=\"eyebrow\">QUICK ACCESS</div>\n    <h2 class=\"page-headline\" style=\"font-size: 25px; margin-bottom: 20px;\">Explore Store &amp; Hub</h2>\n\n    <div class=\"grid-4\">\n      <a href=\"shop.html\" class=\"dash-card vibrant-card accent-amber\">\n        <span class=\"dash-badge\">40% OFF</span>\n        <div class=\"dash-icon\">🛍️</div>\n        <div class=\"dash-title\">All Materials</div>\n        <div class=\"dash-sub\">Mega Packs · 40% off</div>\n      </a>\n\n      <a href=\"catalog.html?type=ppts\" class=\"dash-card vibrant-card accent-sky\">\n        <div class=\"dash-icon\">📽️</div>\n        <div class=\"dash-title\">Lesson PPTs</div>\n        <div class=\"dash-sub\">Class VI to X slides</div>\n      </a>\n\n      <a href=\"grammar.html\" class=\"dash-card vibrant-card accent-amber\">\n        <div class=\"dash-icon\">📖</div>\n        <div class=\"dash-title\">Grammar Topics</div>\n        <div class=\"dash-sub\">25 chapters · PPT + PDF</div>\n      </a>\n\n      <a href=\"catalog.html?type=worksheets\" class=\"dash-card vibrant-card accent-emerald\">\n        <div class=\"dash-icon\">📝</div>\n        <div class=\"dash-title\">Worksheets</div>\n        <div class=\"dash-sub\">Practice sheets</div>\n      </a>\n\n      <a href=\"catalog.html?type=materials\" class=\"dash-card vibrant-card accent-violet\">\n        <div class=\"dash-icon\">📚</div>\n        <div class=\"dash-title\">Study Materials</div>\n        <div class=\"dash-sub\">Notes &amp; guides</div>\n      </a>\n\n      <a href=\"catalog.html?type=papers\" class=\"dash-card vibrant-card accent-coral\">\n        <div class=\"dash-icon\">❓</div>\n        <div class=\"dash-title\">Question Papers</div>\n        <div class=\"dash-sub\">Exam practice</div>\n      </a>\n\n      <a href=\"about.html\" class=\"dash-card vibrant-card accent-sky\">\n        <div class=\"dash-icon\">👤</div>\n        <div class=\"dash-title\">About Raman Sir</div>\n        <div class=\"dash-sub\">Know your teacher</div>\n      </a>\n\n      <a href=\"contact.html\" class=\"dash-card vibrant-card accent-emerald\">\n        <div class=\"dash-icon\">🎧</div>\n        <div class=\"dash-title\">Contact &amp; FAQ</div>\n        <div class=\"dash-sub\">Support &amp; Policies</div>\n      </a>\n    </div>\n  </main>"}, "grammar.html": {"title": "Grammar Topics (25) · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">GRAMMAR TOPICS</div>\n    <h1 class=\"page-headline\">Grammar, topic by topic.</h1>\n    <p class=\"page-subheadline\">\n      25 topics, one for every chapter of the grammar course. Each topic comes as a PPT and a PDF (₹59 each), or save 40% with the Complete Pack. Files arrive in your email right after payment.\n    </p>\n\n    <div id=\"complete-pack-box\"></div>\n\n    <!-- Search & Interactive Practice Bar -->\n    <div class=\"grid-2\" style=\"align-items: center; margin-bottom: 10px;\">\n      <input type=\"text\" id=\"grammar-search\" class=\"search-input\" style=\"margin-bottom: 0;\" placeholder=\"🔍 Search 25 grammar topics (e.g. Tenses, Passive, Modals)...\" />\n\n      <div class=\"card\" style=\"display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 11px 18px; margin-bottom: 0;\">\n        <div style=\"display: flex; align-items: center; gap: 10px;\">\n          <span style=\"font-size: 20px;\">🧠</span>\n          <strong style=\"color: var(--text-main); font-size: 14px;\">Free Interactive Lessons &amp; Quizzes</strong>\n        </div>\n        <div style=\"display: flex; gap: 8px;\">\n          <a href=\"nouns.html\" class=\"btn-outline-pill\" style=\"padding: 6px 14px; font-size: 13px; color: var(--gold);\">Nouns</a>\n          <a href=\"pronouns.html\" class=\"btn-outline-pill\" style=\"padding: 6px 14px; font-size: 13px; color: var(--gold);\">Pronouns</a>\n        </div>\n      </div>\n    </div>\n\n    <!-- 25 Topics 2-Column Grid -->\n    <div id=\"topics-list\" class=\"grid-2\" style=\"margin-top: 18px;\"></div>\n\n    <div id=\"trust-container\"></div>\n  </main>"}, "index.html": {"title": "Raman Universal · English Learning Hub", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <!-- Top Product Sample Slides Carousel (Above Welcome Banner) -->\n    <section class=\"sample-carousel-wrap\" id=\"sample-carousel\" aria-label=\"Product Sample Slides Showcase\">\n      <div class=\"sample-carousel-header\">\n        <div style=\"display: flex; align-items: center; gap: 10px;\">\n          <span class=\"sample-live-dot\"></span>\n          <span class=\"eyebrow\" style=\"margin-bottom: 0;\">SAMPLE SLIDES &amp; MATERIALS PREVIEW</span>\n        </div>\n        <div class=\"sample-counter\" id=\"sample-counter\">Slide 1 of 5</div>\n      </div>\n\n      <div class=\"sample-stage\" id=\"sample-stage\">\n        <!-- Rendered dynamically by initHomePage() -->\n      </div>\n\n      <div class=\"sample-controls\">\n        <div class=\"sample-dots\" id=\"sample-dots\"></div>\n        <div style=\"display: flex; align-items: center; gap: 10px;\">\n          <button type=\"button\" class=\"sample-nav-btn\" onclick=\"prevSampleSlide()\" aria-label=\"Previous Slide\">← Prev</button>\n          <button type=\"button\" class=\"sample-nav-btn\" onclick=\"nextSampleSlide()\" aria-label=\"Next Slide\">Next →</button>\n        </div>\n      </div>\n    </section>\n\n    <!-- Full-Width Welcome Banner (No duplicate profile card) -->\n    <section class=\"web-hero web-hero-single\">\n      <div>\n        <div style=\"display: flex; align-items: center; gap: 12px; margin-bottom: 12px;\">\n          <img src=\"assets/images/logo.png\" alt=\"R Logo\" style=\"width: 36px; height: 36px;\" />\n          <div class=\"web-hero-eyebrow\" style=\"margin-bottom: 0;\">WELCOME TO ENGLISH LEARNING HUB</div>\n        </div>\n        <h1 class=\"web-hero-title\">Learn easily. <span>Teach easily.</span> Save time.</h1>\n        <p class=\"web-hero-desc\" style=\"max-width: 820px;\">\n          Ready-made English learning and teaching materials for Class VI to X—animated lesson PPTs, 25 grammar chapters, printable worksheets, study guides, and exam-style question papers delivered straight to your email.\n        </p>\n        <div class=\"web-hero-actions\">\n          <a href=\"shop.html\" class=\"btn-pill\" style=\"padding: 13px 26px; font-size: 15px;\">🛍️ Explore All Materials</a>\n          <a href=\"catalog.html?type=ppts\" class=\"btn-outline-pill\" style=\"padding: 13px 24px; font-size: 15px;\">📽️ Browse Lesson PPTs</a>\n          <button type=\"button\" class=\"btn-outline-pill\" style=\"padding: 13px 22px; font-size: 15px;\" onclick=\"openCheckout('Free Sample Lesson PPT', 0, PAYMENT_LINKS.freeSample)\">⬇ Try Free Sample</button>\n          <a href=\"nouns.html\" class=\"btn-outline-pill\" style=\"padding: 13px 22px; font-size: 15px;\">🧠 Free Grammar Quizzes</a>\n        </div>\n      </div>\n    </section>\n\n    <!-- Rotating Quotation Banner -->\n    <section class=\"quote-card\" id=\"quote-card\" title=\"Click for next quote\">\n      <div class=\"quote-top-row\">\n        <div class=\"quote-mark\">“</div>\n        <div class=\"quote-text\" id=\"quote-text\">Learn easily. Teach easily. Save time.</div>\n      </div>\n      <div class=\"quote-bottom-row\">\n        <div class=\"quote-author\" id=\"quote-author\">— Raman Sir</div>\n        <div class=\"quote-dots\" id=\"quote-dots\"></div>\n      </div>\n    </section>\n\n    <!-- What You Will Find (5-Column Full Workarea Grid) -->\n    <section class=\"section-block\">\n      <div class=\"eyebrow\">WHAT YOU WILL FIND</div>\n      <h2 class=\"page-headline\" style=\"margin-bottom: 22px;\">Everything for English, Class VI to X</h2>\n\n      <div class=\"grid-5\">\n        <a href=\"grammar.html\" class=\"card card-hover feature-card-vibrant accent-amber\">\n          <div class=\"icon-badge\">📖</div>\n          <div class=\"feature-title\">Grammar Topics</div>\n          <div class=\"feature-sub\">Simple explanations, examples, practice and quizzes</div>\n          <div class=\"feature-card-cta\">Explore 25 Chapters →</div>\n        </a>\n\n        <a href=\"catalog.html?type=ppts\" class=\"card card-hover feature-card-vibrant accent-sky\">\n          <div class=\"icon-badge\">📽️</div>\n          <div class=\"feature-title\">Lesson PPTs &amp; Decks</div>\n          <div class=\"feature-sub\">Ready-to-use animated slides for the classroom</div>\n          <div class=\"feature-card-cta\">Browse Class Slides →</div>\n        </a>\n\n        <a href=\"catalog.html?type=worksheets\" class=\"card card-hover feature-card-vibrant accent-emerald\">\n          <div class=\"icon-badge\">📝</div>\n          <div class=\"feature-title\">Worksheets</div>\n          <div class=\"feature-sub\">Printable practice sheets for every topic</div>\n          <div class=\"feature-card-cta\">View Worksheets →</div>\n        </a>\n\n        <a href=\"catalog.html?type=materials\" class=\"card card-hover feature-card-vibrant accent-violet\">\n          <div class=\"icon-badge\">📚</div>\n          <div class=\"feature-title\">Study Materials</div>\n          <div class=\"feature-sub\">Clear notes and guides for students and teachers</div>\n          <div class=\"feature-card-cta\">Open Study Guides →</div>\n        </a>\n\n        <a href=\"catalog.html?type=papers\" class=\"card card-hover feature-card-vibrant accent-coral\">\n          <div class=\"icon-badge\">❓</div>\n          <div class=\"feature-title\">Question Papers</div>\n          <div class=\"feature-sub\">Exam-style practice papers and unit tests</div>\n          <div class=\"feature-card-cta\">Practice Papers →</div>\n        </a>\n      </div>\n    </section>\n\n    <!-- How I Teach (3-Column Full Workarea Grid) -->\n    <section class=\"section-block\">\n      <div class=\"eyebrow\">HOW I TEACH</div>\n      <h2 class=\"page-headline\" style=\"margin-bottom: 22px;\">Three things I hold on to in every lesson</h2>\n\n      <div class=\"grid-3\">\n        <div class=\"card vibrant-card accent-amber\">\n          <div class=\"principle-title\">Real knowledge, not only marks</div>\n          <div class=\"principle-body\">\n            Marks matter, but I want my students to really understand English grammar and carry it into life. When the grammar is clear, the marks follow.\n          </div>\n        </div>\n\n        <div class=\"card vibrant-card accent-sky\">\n          <div class=\"principle-title\">Simple first</div>\n          <div class=\"principle-body\">\n            Every rule starts with a plain explanation and an everyday example. Hard terms come only after the idea is clear.\n          </div>\n        </div>\n\n        <div class=\"card vibrant-card accent-emerald\">\n          <div class=\"principle-title\">Respect the teacher’s time</div>\n          <div class=\"principle-body\">\n            I know how many hours teachers spend making slides and worksheets. These materials are ready to use, so that time goes back to teaching.\n          </div>\n        </div>\n      </div>\n    </section>\n\n    <!-- Share with Friends & Colleagues -->\n    <section class=\"share-hub-banner\" aria-label=\"Share Raman Universal with Friends\">\n      <div style=\"max-width: 720px;\">\n        <div class=\"eyebrow\" style=\"margin-bottom: 4px;\">SHARE WITH FRIENDS &amp; TEACHERS</div>\n        <h3 style=\"color: var(--text-main); font-size: 20px; font-weight: 700; margin-bottom: 6px;\">Know a teacher or student who needs Class VI–X English materials?</h3>\n        <p style=\"color: var(--text-body); font-size: 14.5px; margin-bottom: 0;\">\n          Share Raman Universal English Hub directly on WhatsApp or copy the website link in one tap.\n        </p>\n      </div>\n      <div style=\"display: flex; flex-wrap: wrap; gap: 10px;\">\n        <button type=\"button\" class=\"share-btn-wa\" onclick=\"shareRamanUniversal('whatsapp')\">💬 Share on WhatsApp</button>\n        <button type=\"button\" class=\"btn-outline-pill\" onclick=\"shareRamanUniversal('native')\">📤 Share Link</button>\n      </div>\n    </section>\n\n    <!-- Contact (2x2 Grid across Full Workarea) -->\n    <section class=\"section-block\">\n      <div class=\"eyebrow\">CONTACT</div>\n      <h2 class=\"page-headline\" style=\"margin-bottom: 22px;\">Get in touch</h2>\n\n            <div class=\"grid-2\">\n        <div class=\"contact-card vibrant-card accent-coral\">\n          <a href=\"https://www.youtube.com/@RUEnglishGrammar\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">▶️</div>\n            <div>\n              <div class=\"contact-label\">YOUTUBE</div>\n              <div class=\"contact-val\">@RUEnglishGrammar</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('YouTube', '@RUEnglishGrammar')\">Copy</button>\n        </div>\n\n        <div class=\"contact-card vibrant-card accent-sky\">\n          <a href=\"mailto:d.ramanarasimha.rao@gmail.com\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">✉️</div>\n            <div>\n              <div class=\"contact-label\">EMAIL</div>\n              <div class=\"contact-val\">d.ramanarasimha.rao@gmail.com</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('Email', 'd.ramanarasimha.rao@gmail.com')\">Copy</button>\n        </div>\n\n        <div class=\"contact-card vibrant-card accent-emerald\">\n          <a href=\"https://wa.me/919959118123\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">💬</div>\n            <div>\n              <div class=\"contact-label\">WHATSAPP</div>\n              <div class=\"contact-val\">+91 9959118123</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('WhatsApp', '+91 9959118123')\">Copy</button>\n        </div>\n\n        <div class=\"contact-card vibrant-card accent-amber\">\n          <a href=\"https://maps.google.com/?q=Vijayawada,Andhra+Pradesh,India\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; text-decoration: none;\">\n            <div class=\"icon-badge\" style=\"margin-bottom: 0;\">📍</div>\n            <div>\n              <div class=\"contact-label\">ADDRESS</div>\n              <div class=\"contact-val\">Raman Universal English Hub, Vijayawada, Andhra Pradesh, India</div>\n            </div>\n          </a>\n          <button type=\"button\" class=\"copy-btn\" onclick=\"copyText('Address', 'Raman Universal English Hub, Vijayawada, Andhra Pradesh, India')\">Copy</button>\n        </div>\n      </div>\n    </section>\n\n    <!-- Footer -->\n    <footer class=\"site-footer\">\n      <div style=\"color: var(--gold); font-size: 24px; margin-bottom: 10px;\">✨</div>\n      <div style=\"color: var(--gold); font-size: 12px; font-weight: 600; letter-spacing: 2px; margin-bottom: 8px;\">\n        LEARN EASILY. TEACH EASILY. SAVE TIME.\n      </div>\n      <div style=\"color: var(--text-muted); font-size: 13px;\">© Raman Universal English Hub · Vijayawada, Andhra Pradesh</div>\n    </footer>\n  </main>"}, "nouns-quiz.html": {"title": "Nouns Quiz · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">INTERACTIVE TEST</div>\n    <h1 class=\"page-headline\" style=\"margin-bottom: 24px;\">Nouns Quiz</h1>\n    <div id=\"quiz-container\" class=\"grid-2\"></div>\n    <div id=\"quiz-actions\" style=\"margin-top: 24px;\"></div>\n  </main>"}, "nouns.html": {"title": "Nouns · Grammar Lesson · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">FREE INTERACTIVE LESSON</div>\n    <h1 class=\"page-headline\">Nouns</h1>\n    <p class=\"page-subheadline\">Learn the definition, everyday examples, and the five main types of nouns, then test your understanding.</p>\n\n    <div class=\"grid-2\">\n      <div class=\"card vibrant-card accent-amber\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Definition</h2>\n        <p style=\"color: var(--text-main); font-size: 17.5px; line-height: 1.6;\">\n          A noun is the name of a person, place, animal, thing, or idea.\n        </p>\n      </div>\n\n      <div class=\"card vibrant-card accent-sky\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Examples</h2>\n        <p style=\"color: var(--text-main); font-size: 17px; line-height: 1.75;\">\n          <strong>Person:</strong> Raman Sir &nbsp;·&nbsp; <strong>Place:</strong> Vijayawada<br />\n          <strong>Animal:</strong> Tiger &nbsp;·&nbsp; <strong>Thing:</strong> Book &nbsp;·&nbsp; <strong>Idea:</strong> Honesty\n        </p>\n      </div>\n\n      <div class=\"card vibrant-card accent-emerald\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Types of Nouns</h2>\n        <p style=\"color: var(--text-main); font-size: 17px; line-height: 1.75;\">\n          1. Proper Noun<br />\n          2. Common Noun<br />\n          3. Collective Noun<br />\n          4. Material Noun<br />\n          5. Abstract Noun\n        </p>\n      </div>\n\n      <div class=\"card vibrant-card accent-violet\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Practice</h2>\n        <p style=\"color: var(--text-main); font-size: 17px; line-height: 1.75;\">\n          Identify the nouns:<br /><br />\n          1. Raman Sir teaches English.<br />\n          2. The tiger lives in the forest.<br />\n          3. Honesty is the best policy.\n        </p>\n      </div>\n    </div>\n\n    <div style=\"margin-top: 28px; display: flex; gap: 14px; flex-wrap: wrap;\">\n      <a href=\"nouns-quiz.html\" class=\"btn-pill\" style=\"padding: 14px 28px; font-size: 15.5px;\">📝 Take Nouns Quiz →</a>\n      <a href=\"grammar.html\" class=\"btn-outline-pill\">← Back to Grammar Topics</a>\n    </div>\n  </main>"}, "policies.html": {"title": "Policies · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">LEGAL &amp; USAGE</div>\n    <h1 class=\"page-headline\">Clear rules, so everyone knows where they stand</h1>\n    <div style=\"color: var(--text-muted); font-size: 14px; margin-bottom: 24px;\">Last updated: 13 November 2026</div>\n\n    <div class=\"grid-2\">\n      <div class=\"card vibrant-card accent-amber\">\n        <h2 style=\"color: var(--gold); font-size: 20px; font-weight: 600; margin-bottom: 12px;\">1. Terms and Conditions</h2>\n        <ul style=\"padding-left: 18px; color: var(--text-body); font-size: 14.5px; line-height: 1.7;\">\n          <li>Raman Universal (ramanuniversal.com) is run by Raman Universal English Hub in Andhra Pradesh, India.</li>\n          <li>All prices are in Indian Rupees (INR). Buyers under 18 should purchase with a parent or guardian.</li>\n          <li>Payments are processed securely by Razorpay. We never see or store your card, UPI, or bank details.</li>\n          <li>Digital files are emailed immediately after successful payment to the email entered at checkout.</li>\n          <li>Governed by the laws of India; disputes fall under courts at Vijayawada, Andhra Pradesh.</li>\n        </ul>\n      </div>\n\n      <div class=\"card vibrant-card accent-sky\">\n        <h2 style=\"color: var(--gold); font-size: 20px; font-weight: 600; margin-bottom: 12px;\">2. Privacy Policy</h2>\n        <ul style=\"padding-left: 18px; color: var(--text-body); font-size: 14.5px; line-height: 1.7;\">\n          <li>We collect your name, email address, and phone number (if provided) solely to deliver your files, confirm payment, and handle support.</li>\n          <li>We never sell or rent your personal details.</li>\n          <li>You may request access, correction, or deletion of your personal details at d.ramanarasimha.rao@gmail.com under the Digital Personal Data Protection Act, 2023.</li>\n        </ul>\n      </div>\n\n      <div class=\"card vibrant-card accent-emerald\">\n        <h2 style=\"color: var(--gold); font-size: 20px; font-weight: 600; margin-bottom: 12px;\">3. Refund and Cancellation</h2>\n        <ul style=\"padding-left: 18px; color: var(--text-body); font-size: 14.5px; line-height: 1.7;\">\n          <li>Digital files are delivered immediately after payment, so orders cannot be cancelled or refunded after delivery.</li>\n          <li>Write to us within 7 days of payment if: (1) you did not receive files within 24 hours, (2) you were charged twice, or (3) a file is damaged or incorrect.</li>\n          <li>Approved refunds return to your original payment method within 5–7 working days.</li>\n        </ul>\n      </div>\n\n      <div class=\"card vibrant-card accent-violet\">\n        <h2 style=\"color: var(--gold); font-size: 20px; font-weight: 600; margin-bottom: 12px;\">4. Licence and Usage</h2>\n        <p style=\"color: var(--text-main); font-weight: 700; margin-bottom: 6px;\">YOU MAY:</p>\n        <ul style=\"list-style: none; color: var(--text-body); font-size: 14.5px; line-height: 1.7; margin-bottom: 14px;\">\n          <li>✓ Study from the files yourself.</li>\n          <li>✓ Show the PPTs in your own classes.</li>\n          <li>✓ Print worksheets and question papers for your own students.</li>\n        </ul>\n        <p style=\"color: var(--text-main); font-weight: 700; margin-bottom: 6px;\">YOU MAY NOT:</p>\n        <ul style=\"list-style: none; color: var(--text-body); font-size: 14.5px; line-height: 1.7;\">\n          <li>✕ Sell, rent, or share files on WhatsApp/Telegram groups, websites, or shared drives.</li>\n          <li>✕ Remove the Raman Universal name/logo or use files in paid coaching material without a school licence.</li>\n        </ul>\n      </div>\n    </div>\n  </main>"}, "pronouns-quiz.html": {"title": "Pronouns Quiz · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">INTERACTIVE TEST</div>\n    <h1 class=\"page-headline\" style=\"margin-bottom: 24px;\">Pronouns Quiz</h1>\n    <div id=\"quiz-container\" class=\"grid-2\"></div>\n    <div id=\"quiz-actions\" style=\"margin-top: 24px;\"></div>\n  </main>"}, "pronouns.html": {"title": "Pronouns · Grammar Lesson · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">FREE INTERACTIVE LESSON</div>\n    <h1 class=\"page-headline\">Pronouns</h1>\n    <p class=\"page-subheadline\">Learn how pronouns replace nouns, explore their six categories, and practice identifying them.</p>\n\n    <div class=\"grid-2\">\n      <div class=\"card vibrant-card accent-amber\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Definition</h2>\n        <p style=\"color: var(--text-main); font-size: 17.5px; line-height: 1.6;\">\n          A pronoun is a word used in place of a noun.\n        </p>\n      </div>\n\n      <div class=\"card vibrant-card accent-sky\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Examples</h2>\n        <p style=\"color: var(--text-main); font-size: 17px; line-height: 1.65;\">\n          Raman Sir is a teacher.<br />\n          <strong>He</strong> teaches English.<br /><br />\n          The word 'He' is a pronoun.\n        </p>\n      </div>\n\n      <div class=\"card vibrant-card accent-emerald\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Types of Pronouns</h2>\n        <p style=\"color: var(--text-main); font-size: 17px; line-height: 1.7;\">\n          1. Personal Pronouns<br />\n          2. Demonstrative Pronouns<br />\n          3. Interrogative Pronouns<br />\n          4. Relative Pronouns<br />\n          5. Reflexive Pronouns<br />\n          6. Possessive Pronouns\n        </p>\n      </div>\n\n      <div class=\"card vibrant-card accent-violet\">\n        <h2 style=\"color: var(--gold); font-size: 21px; font-weight: 600; margin-bottom: 10px;\">Practice</h2>\n        <p style=\"color: var(--text-main); font-size: 17px; line-height: 1.7;\">\n          Identify the pronouns:<br /><br />\n          1. He is reading a book.<br />\n          2. They are playing cricket.<br />\n          3. She teaches English.\n        </p>\n      </div>\n    </div>\n\n    <div style=\"margin-top: 28px; display: flex; gap: 14px; flex-wrap: wrap;\">\n      <a href=\"pronouns-quiz.html\" class=\"btn-pill\" style=\"padding: 14px 28px; font-size: 15.5px;\">📝 Take Pronouns Quiz →</a>\n      <a href=\"grammar.html\" class=\"btn-outline-pill\">← Back to Grammar Topics</a>\n    </div>\n  </main>"}, "shop.html": {"title": "All Materials · Shop · Raman Universal", "header": "<header class=\"top-header-bar\">\n    <div class=\"top-bar-left\">\n      <a href=\"index.html\" class=\"top-bar-brand\" aria-label=\"Raman Universal Home\">\n        <img src=\"assets/images/logo.png\" alt=\"Raman Universal Logo\" class=\"top-bar-logo\" />\n        <span class=\"top-bar-title\">Raman Universal</span>\n      </a>\n    </div>\n  </header>", "main": "<main class=\"workarea\">\n    <div class=\"eyebrow\">THE SHOP</div>\n    <h1 class=\"page-headline\">Everything for the English classroom, in one place.</h1>\n    <p class=\"page-subheadline\">\n      Choose what you need, then pick your class. Files arrive in your email right after payment.\n    </p>\n\n    <!-- 5 Category Cards in Full-Width Grid -->\n    <div class=\"grid-3\" style=\"margin-bottom: 32px;\">\n      <a href=\"catalog.html?type=ppts\" class=\"card card-hover feature-card-vibrant accent-sky\" style=\"display: flex; flex-direction: column; justify-content: space-between;\">\n        <div>\n          <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;\">\n            <span class=\"bundle-badge\" style=\"margin: 0;\">AVAILABLE NOW</span>\n            <span style=\"font-size: 24px;\">📽️</span>\n          </div>\n          <div style=\"color: var(--text-main); font-size: 21px; font-weight: 600; margin-bottom: 8px;\">Lesson PPTs</div>\n          <div style=\"color: var(--text-body); font-size: 14.5px; margin-bottom: 14px;\">\n            Animated, ready-to-teach slides, lesson by lesson, for Class VI to X.\n          </div>\n        </div>\n        <div style=\"color: var(--gold); font-weight: 700; font-size: 14.5px;\">Browse lesson PPTs →</div>\n      </a>\n\n      <a href=\"grammar.html\" class=\"card card-hover feature-card-vibrant accent-amber\" style=\"display: flex; flex-direction: column; justify-content: space-between;\">\n        <div>\n          <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;\">\n            <span class=\"bundle-badge\" style=\"margin: 0;\">AVAILABLE NOW</span>\n            <span style=\"font-size: 24px;\">📖</span>\n          </div>\n          <div style=\"color: var(--text-main); font-size: 21px; font-weight: 600; margin-bottom: 8px;\">Grammar Topics</div>\n          <div style=\"color: var(--text-body); font-size: 14.5px; margin-bottom: 14px;\">\n            25 topics, one for every chapter: sentences, tenses, articles, clauses and more. Each topic has a PPT and a PDF.\n          </div>\n        </div>\n        <div style=\"color: var(--gold); font-weight: 700; font-size: 14.5px;\">Browse grammar topics →</div>\n      </a>\n\n      <a href=\"catalog.html?type=worksheets\" class=\"card card-hover feature-card-vibrant accent-emerald\" style=\"display: flex; flex-direction: column; justify-content: space-between;\">\n        <div>\n          <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;\">\n            <span class=\"bundle-badge\" style=\"margin: 0;\">AVAILABLE NOW</span>\n            <span style=\"font-size: 24px;\">📝</span>\n          </div>\n          <div style=\"color: var(--text-main); font-size: 21px; font-weight: 600; margin-bottom: 8px;\">Worksheets</div>\n          <div style=\"color: var(--text-body); font-size: 14.5px; margin-bottom: 14px;\">\n            Printable practice sheets for class work and home tasks, topic by topic.\n          </div>\n        </div>\n        <div style=\"color: var(--gold); font-weight: 700; font-size: 14.5px;\">Browse worksheets →</div>\n      </a>\n\n      <a href=\"catalog.html?type=materials\" class=\"card card-hover feature-card-vibrant accent-violet\" style=\"display: flex; flex-direction: column; justify-content: space-between;\">\n        <div>\n          <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;\">\n            <span class=\"bundle-badge\" style=\"margin: 0;\">AVAILABLE NOW</span>\n            <span style=\"font-size: 24px;\">📚</span>\n          </div>\n          <div style=\"color: var(--text-main); font-size: 21px; font-weight: 600; margin-bottom: 8px;\">Study Materials</div>\n          <div style=\"color: var(--text-body); font-size: 14.5px; margin-bottom: 14px;\">\n            Notes, question banks and revision material for each class.\n          </div>\n        </div>\n        <div style=\"color: var(--gold); font-weight: 700; font-size: 14.5px;\">Browse study materials →</div>\n      </a>\n\n      <a href=\"catalog.html?type=papers\" class=\"card card-hover feature-card-vibrant accent-coral\" style=\"display: flex; flex-direction: column; justify-content: space-between;\">\n        <div>\n          <div style=\"display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;\">\n            <span class=\"bundle-badge\" style=\"margin: 0;\">AVAILABLE NOW</span>\n            <span style=\"font-size: 24px;\">❓</span>\n          </div>\n          <div style=\"color: var(--text-main); font-size: 21px; font-weight: 600; margin-bottom: 8px;\">Question Papers</div>\n          <div style=\"color: var(--text-body); font-size: 14.5px; margin-bottom: 14px;\">\n            Exam-style question papers and unit tests for regular practice.\n          </div>\n        </div>\n        <div style=\"color: var(--gold); font-weight: 700; font-size: 14.5px;\">Browse question papers →</div>\n      </a>\n\n      <!-- Mission March SSC-2027 Card inside Grid -->\n      <div class=\"card card-strong\" style=\"display: flex; flex-direction: column; justify-content: space-between; background: var(--hero-grad);\">\n        <div>\n          <div class=\"eyebrow\">MISSION MARCH SSC-2027</div>\n          <div style=\"color: var(--text-main); font-size: 20px; font-weight: 600; margin-bottom: 8px;\">Public exam prep for AP SSC Class X</div>\n          <div style=\"color: var(--text-body); font-size: 14px; margin-bottom: 14px;\">\n            Focused English preparation for the public exam, with grammar, worksheets and practice papers step by step.\n          </div>\n        </div>\n        <div>\n          <a href=\"catalog.html?type=ppts&class=4\" class=\"btn-pill\" style=\"padding: 9px 18px; font-size: 13.5px;\">Explore Class X →</a>\n        </div>\n      </div>\n    </div>\n\n    <!-- Find Your Class Quick Bar -->\n    <div class=\"card\" style=\"display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-bottom: 36px;\">\n      <div>\n        <div class=\"eyebrow\" style=\"margin-bottom: 2px;\">FIND YOUR CLASS</div>\n        <div style=\"color: var(--text-body); font-size: 14.5px;\">Jump directly to lesson PPTs and packs for your class</div>\n      </div>\n      <div class=\"pill-bar\" style=\"margin-bottom: 0;\">\n        <a href=\"catalog.html?type=ppts&class=0\" class=\"btn-outline-pill\">Class VI</a>\n        <a href=\"catalog.html?type=ppts&class=1\" class=\"btn-outline-pill\">Class VII</a>\n        <a href=\"catalog.html?type=ppts&class=2\" class=\"btn-outline-pill\">Class VIII</a>\n        <a href=\"catalog.html?type=ppts&class=3\" class=\"btn-outline-pill\">Class IX</a>\n        <a href=\"catalog.html?type=ppts&class=4\" class=\"btn-outline-pill\">Class X</a>\n      </div>\n    </div>\n\n    <!-- All 5 Class Mega Packs in 2-Column Grid -->\n    <div class=\"eyebrow\">CLASS MEGA PACKS</div>\n    <h2 class=\"page-headline\" style=\"font-size: 26px;\">Everything for your class, 40% off</h2>\n    <p class=\"page-subheadline\">\n      Lesson PPTs, worksheets, study materials and question papers for one class in a single pack. One payment, all files by email.\n    </p>\n\n    <div id=\"mega-packs-container\" class=\"grid-2\"></div>\n    <div id=\"trust-container\"></div>\n  </main>"}};

function getNormalizedRoute(urlStr) {
  const u = new URL(urlStr, window.location.href);
  let file = u.pathname.split('/').pop();
  if (!file || !file.includes('.')) file = 'index.html';
  return { file, search: u.search, full: file + u.search };
}

let RU_CURRENT_ROUTE = getNormalizedRoute(window.location.href);

function updateSidebarActiveState(routeObj) {
  const r = routeObj || RU_CURRENT_ROUTE;
  const path = r.file;
  const params = new URLSearchParams(r.search);
  const catType = params.get('type') || '';

  const states = {
    'index.html': path === 'index.html',
    'about.html': path === 'about.html',
    'shop.html': path === 'shop.html',
    'catalog.html?type=ppts': path === 'catalog.html' && (catType === 'ppts' || catType === ''),
    'grammar.html': path === 'grammar.html' || path === 'nouns.html' || path === 'nouns-quiz.html' || path === 'pronouns.html' || path === 'pronouns-quiz.html',
    'catalog.html?type=worksheets': path === 'catalog.html' && catType === 'worksheets',
    'catalog.html?type=materials': path === 'catalog.html' && catType === 'materials',
    'catalog.html?type=papers': path === 'catalog.html' && catType === 'papers',
    'dashboard.html': path === 'dashboard.html',
    'contact.html': path === 'contact.html',
    'policies.html': path === 'policies.html',
  };

  document.querySelectorAll('#ru-sidebar .sidebar-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', !!states[href]);
  });
}

function navigateInstant(href, push = true) {
  const target = getNormalizedRoute(href);

  if (target.file === RU_CURRENT_ROUTE.file && target.search === RU_CURRENT_ROUTE.search) {
    toggleSidebar(false);
    return;
  }

  const view = RU_PAGE_VIEWS[target.file];
  const contentArea = document.querySelector('.main-content-area');
  if (!view || !contentArea) {
    window.location.href = href;
    return;
  }

  if (ruActiveQuoteTimer) { clearInterval(ruActiveQuoteTimer); ruActiveQuoteTimer = null; }
  if (ruSampleTimer) { clearInterval(ruSampleTimer); ruSampleTimer = null; }

  RU_CURRENT_ROUTE = target;

  if (push) {
    try {
      window.history.pushState({ href: target.full }, '', target.full);
    } catch (e) {}
  }

  document.title = view.title;
  contentArea.innerHTML = view.header + view.main;

  const appBarInner = contentArea.querySelector('.top-bar-left');
  if (appBarInner) {
    const btn = document.createElement('button');
    btn.className = 'mobile-menu-btn';
    btn.setAttribute('aria-label', 'Open Menu');
    btn.innerHTML = '☰';
    btn.onclick = () => toggleSidebar(true);
    appBarInner.insertBefore(btn, appBarInner.firstChild);
  }

  runControllerForRoute(target);
  updateSidebarActiveState(target);
  trackGaPageView('/' + target.full, view.title);
  toggleSidebar(false);
  window.scrollTo(0, 0);
}

document.addEventListener('click', function(e) {
  const anchor = e.target.closest('a[href]');
  if (!anchor) return;
  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#') || anchor.target === '_blank') {
    return;
  }
  e.preventDefault();
  navigateInstant(href, true);
});

window.addEventListener('popstate', function(e) {
  const targetHref = (e.state && e.state.href) ? e.state.href : window.location.href;
  navigateInstant(targetHref, false);
});

document.addEventListener('DOMContentLoaded', function() {
  renderSidebarNavigation();
  updateSidebarActiveState(RU_CURRENT_ROUTE);
  runControllerForRoute(RU_CURRENT_ROUTE);
});
