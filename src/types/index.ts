export type Subscription = "free" | "basic" | "premium";
export type Species = "dog" | "cat" | "bird" | "rabbit" | "other";
export type MessageRole = "user" | "pet";

export const SPECIES_OPTIONS: { value: Species; label: string; emoji: string }[] = [
  { value: "dog", label: "강아지", emoji: "🐶" },
  { value: "cat", label: "고양이", emoji: "🐱" },
  { value: "bird", label: "새", emoji: "🐦" },
  { value: "rabbit", label: "토끼", emoji: "🐰" },
  { value: "other", label: "기타", emoji: "🐾" },
];
