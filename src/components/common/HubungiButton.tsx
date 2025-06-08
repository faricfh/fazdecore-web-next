"use client";

interface HubungiButtonProps {
  className?: string;
  children?: React.ReactNode;
}
export default function HubungiButton({
  className,
  children = "Hubungi Kami",
}: HubungiButtonProps) {
  const handleClick = () => {
    const input = document.getElementById("wa-link") as HTMLInputElement;
    if (input?.value) {
      window.open(input.value, "_blank");
    }
  };

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
