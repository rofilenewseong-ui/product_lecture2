import MobileContainer from "@/components/layout/MobileContainer";

export default function FullscreenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MobileContainer>{children}</MobileContainer>;
}
