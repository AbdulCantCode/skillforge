/** Returns current level given total XP */
export function getLevel(xp: number) {
    return Math.floor(xp / 500) + 1;
}

/** Returns XP needed to reach next level */
export function xpToNextLevel(xp: number) {
    const level = getLevel(xp);
    return level * 500 - xp;
}

/** Returns progress percentage within current level */
export function levelProgress(xp: number) {
    return ((xp % 500) / 500) * 100;
}

/** Calculates XP for typing test */
export function calcTypingXp(wpm: number): number {
    if (wpm <= 20) return 10;
    return Math.min(10 + (wpm - 20) * 2, 100);
}

/** Calculates XP for aptitude test */
export function calcAptitudeXp(score: number, total: number): number {
    const pct = score / total;
    if (pct >= 1) return 100;
    if (pct >= 0.6) return Math.round(pct * 80);
    return 0;
}

/** Formats a date as "2 hours ago" / "Jan 5" */
export function timeAgo(date: Date | null | string): string {
    if (!date) return "";
    const d = typeof date === "string" ? new Date(date) : date;
    const diff = Date.now() - d.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Greets user based on time of day */
export function greeting(): string {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
}

/** Generates a deterministic color from a string (name) */
export function nameToColor(name: string): string {
    const colors = ["#00D4FF", "#10F587", "#7C3AED", "#FF6B35", "#FF4545", "#F59E0B"];
    let hash = 0;
    for (const c of name) hash = c.charCodeAt(0) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
}

/** Initials from a name */
export function initials(name: string): string {
    return name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

/** Build last 52 weeks of dates */
export function buildWeekGrid(): string[] {
    const days: string[] = [];
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - 363);
    const d = new Date(start);
    while (d <= today) {
        days.push(d.toISOString().split("T")[0]);
        d.setDate(d.getDate() + 1);
    }
    return days;
}
