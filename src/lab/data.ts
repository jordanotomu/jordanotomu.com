// shared content for the /lab design variants. mirrors the live site so the
// variants can be compared on real content; the live pages stay the source of truth.
import { getCollection, render } from "astro:content";

export const links = {
    linkedin: "https://linkedin.com/in/jordanotomu/",
    github: "https://github.com/jordanotomu",
    x: "https://x.com/jordanvsdaworld",
    spotify: "https://open.spotify.com/user/qnooztog40bez8my4wzrvvy2d?si=390aea0c7b624827",
    instagram: "https://instagram.com/nott.jordan",
    resume: "/resume.pdf",
    email: "jotomu@uh.edu",
    ugcEmail: "jordanotomu@gmail.com",
};

export const bio = [
    "hi, i'm jordan. a cs student at the university of houston who spent this past summer as a software engineering intern at snap.",
    "most of my time goes into building: systems, infra, saas, and the occasional side experiment. when i'm not writing code i'm trenching crypto markets, watching tv and documentaries, listening to music, or deep in history and geography.",
    "i like small, well-crafted things. i think the best way to learn is to build it badly first, then do it well.",
];

export const motto = { text: "those who know do not speak; those who speak do not know.", by: "laozi" };

export const ugc = {
    headline: "$30K/mo ugc creator",
    sub: "short-form videos for consumer apps.",
    // figures come from the analytics dashboards in `results` (pulled dec 11, 2026)
    stats: [
        { value: "250M+", label: "total views across platforms" },
        { value: "165K+", label: "followers across all platforms" },
        { value: "16.1M", label: "views on one video" },
        { value: "5.6M", label: "likes on tiktok" },
        { value: "$44K", label: "earned in 60 days from one app program" },
        { value: "72.5K", label: "subscribers on youtube" },
    ],
    platforms: [
        { name: "TikTok", audience: "35K followers", views: "95.6M", period: "past year", highlight: "5.6M likes · 700K shares" },
        { name: "Facebook", audience: "49K followers", views: "69.8M", period: "2026", highlight: "1.5M interactions" },
        { name: "YouTube Shorts", audience: "72.5K subscribers", views: "26.7M", period: "28 days (oct)", highlight: "+29.5K subscribers in 28 days" },
        { name: "Snapchat", audience: "2.2K followers", views: "1.7M", period: "past 90 days", highlight: "70K likes · 17.7K shares" },
    ],
    tier1: "~95% of my audience is in the u.s., u.k., canada and australia.",
    results: [
        { src: "/assets/ugc/yt-studio-28d.jpg", label: "YouTube · 28 days", caption: "26.7M views and +29.5K subscribers on YouTube Shorts in 28 days." },
        { src: "/assets/ugc/tiktok-dec.jpg", label: "TikTok · 1 year", caption: "95.6M views, 5.6M likes and 700K shares on TikTok over the past year." },
        { src: "/assets/ugc/fb-dec.jpg", label: "Facebook · 2026", caption: "69.8M views and 1.5M interactions on Facebook this year." },
        { src: "/assets/ugc/sideshift-dec.jpg", label: "Earnings · Cantina", caption: "$44,540 earned from one app program since september, $33K of it in october." },
    ],
    brands: [
        { name: "Cantina", logo: "/assets/logos/cantina.png", dates: "Sep 2026 – now", wordmark: true },
        { name: "Halo AI", logo: "/assets/logos/halo.png", dates: "Jan 2026 – now" },
        { name: "Arcads", logo: "/assets/logos/arcads.jpg", dates: "Mar 2026" },
        { name: "Undisclosed brand", nda: true, dates: "under NDA" },
        { name: "Undisclosed brand", nda: true, dates: "under NDA" },
    ] as { name: string; logo?: string; dates: string; wordmark?: boolean; nda?: boolean }[],
    tool: {
        name: "fakechat",
        url: "https://project-fcz9u.vercel.app",
        blurb: "i build my own ugc tools. fakechat is the one i use most: script an imessage-style chat, add an ai hook, export a ready-to-post video. free to use.",
        shot: "/assets/ugc/fakechat-editor.jpg",
        phone: "/assets/ugc/fakechat-phone.jpg",
    },
};

export { onRepeat, albumWall } from "~/data/music";

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
    b.data.order - a.data.order;

async function withContent<T extends { data: any }>(entries: T[]) {
    return Promise.all(
        entries.sort(byOrder).map(async (e) => ({ data: e.data, Content: (await render(e as any)).Content }))
    );
}

export async function loadContent() {
    const [experience, education, projects] = await Promise.all([
        getCollection("experience", (e) => !e.data.hidden).then(withContent),
        getCollection("education").then(withContent),
        getCollection("projects").then(withContent),
    ]);
    return { experience, education, projects };
}

// logos that exist as files in /public/assets/logos (others fall back to text)
export const logoSrc: Record<string, string> = {
    snap: "/assets/logos/snap.png",
    jpmc: "/assets/logos/jpmc.png",
    yahoo: "/assets/logos/yahoo-wordmark.png",
    gpisd: "/assets/logos/gpisd.png",
    uh: "/assets/logos/uh.svg",
    sgp: "/assets/logos/sgp.png",
};
