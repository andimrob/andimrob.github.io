export function SampleBadge({ label = "Sample" }: { label?: string }) {
  return (
    <span className="ml-2.5 inline-block rounded border border-[#8b6c70] px-2 align-[3px] text-[13px] leading-normal font-medium tracking-normal text-soft">
      {label}
    </span>
  );
}
