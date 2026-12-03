export type ProductFilm = {
  slug: string; name: string; duration: number; youtubeId: string; poster: string; mark: string; summary: string; appUrl: string | null; projectHref: string | null; transcript: string[]
}

export const productFilms: ProductFilm[] = [
  {
    "slug": "vyaya",
    "name": "Vyaya",
    "duration": 60,
    "youtubeId": "xRpIJcIBETU",
    "poster": "/cinematic/films/vyaya-v4-poster.webp",
    "mark": "/cinematic/films/vyaya-mark.svg",
    "summary": "Log a purchase in seconds, let the assistant draft entries from a message or screenshot, and follow every dollar through charts, down to 3D columns.",
    "appUrl": null,
    "projectHref": "/projects/vyaya",
    "transcript": [
      "Four seventy-five. Eighteen eighty-four. Thirty-seven thirty-six.",
      "By the end of the month, it’s all just… gone.",
      "Meet Vyaya.",
      "Logging a purchase takes seconds. Your regulars are one tap away.",
      "Or skip the typing. Tell the assistant what you bought, drop in a screenshot, and it drafts every entry for you to approve.",
      "Then watch your money come to life.",
      "Follow every dollar, from where it came in, to where it went.",
      "Break it down by category. In three dimensions.",
      "Month by month. Day by day.",
      "Six months of spending, read in a single glance.",
      "Vyaya. Know where your money goes."
    ]
  },
  {
    "slug": "studyflow",
    "name": "StudyFlow",
    "duration": 60,
    "youtubeId": "16iF8BL0QTg",
    "poster": "/cinematic/films/studyflow-v4-poster.webp",
    "mark": "/cinematic/films/studyflow-mark.svg",
    "summary": "Plan the week, focus with the smart timer, save sessions that move your goals, and see where your hours really go.",
    "appUrl": "https://studyflow-v1r4v.vercel.app/",
    "projectHref": "/projects/studyflow",
    "transcript": [
      "You planned six hours today.",
      "How many did you actually study?",
      "Timers in one app. Plans in another. Progress… nowhere.",
      "This is StudyFlow.",
      "Plan your week, subject by subject, with a goal for each one.",
      "When it’s time to focus, start the smart timer. Pomodoro, countdown, or stopwatch.",
      "Save the session with a focus rating, and every minute moves your goal.",
      "Then see the whole picture.",
      "Weekly trends. Streaks. When you focus best, and where your hours really go.",
      "Plan. Focus. Review. Repeat.",
      "StudyFlow. Deep work, measured."
    ]
  },
  {
    "slug": "nura",
    "name": "Nura",
    "duration": 38.5,
    "youtubeId": "ZkpdMELDAdQ",
    "poster": "/cinematic/films/nura-v4-poster.webp",
    "mark": "/cinematic/films/nura-mark.svg",
    "summary": "Apple Watch scores that show their reasons: every weight published, zones linked to the workouts behind them, and each morning compared with your own last 28 nights.",
    "appUrl": "https://nura-v1r4v.vercel.app",
    "projectHref": null,
    "transcript": [
      "Your watch measures everything.",
      "But a score with no reasons is just a number.",
      "Nura explains.",
      "Every number comes with its reasons.",
      "Pick a zone, and see the sessions behind it.",
      "No black box. Every weight is published.",
      "Each morning is measured against your own last twenty-eight nights.",
      "Nura. Request an invite."
    ]
  }
]

/** Privacy-enhanced embed: no YouTube cookies until the viewer presses play. */
export function filmEmbedUrl(film: ProductFilm, autoplay: boolean) {
  const query = new URLSearchParams({ rel: "0", modestbranding: "1", playsinline: "1", cc_lang_pref: "en", ...(autoplay ? { autoplay: "1" } : {}) })
  return `https://www.youtube-nocookie.com/embed/${film.youtubeId}?${query}`
}
export const filmWatchUrl = (film: ProductFilm) => `https://youtu.be/${film.youtubeId}`

export const getProductFilm = (slug: string) => productFilms.find(film => film.slug === slug)
export function filmLength(seconds: number) {
  const rounded = Math.round(seconds)
  return rounded < 60 ? `${rounded}s` : `${Math.floor(rounded / 60)}m ${rounded % 60}s`
}
