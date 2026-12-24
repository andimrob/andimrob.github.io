interface SampleBadgeProps {
  label?: string;
  className?: string;
}

export function SampleBadge({
  label = "Sample",
  className = "ml-2.5 align-[3px]",
}: SampleBadgeProps) {
  return (
    <span
      className={`inline-block rounded border border-[#8b6c70] px-2 text-[13px] leading-normal font-medium tracking-normal text-soft ${className}`}
    >
      {label}
    </span>
  );
}
