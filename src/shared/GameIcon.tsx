export default function GameIcon({ icon }: { icon: string }) {
  if (!icon) return <span className="block size-10 shrink-0" />;
  return <img src={icon} alt="" className="size-10 shrink-0 rounded-full" />;
}
