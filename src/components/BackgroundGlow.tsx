// 글래스 카드 뒤로 비치는 은은한 색 번짐 (장식용)
export default function BackgroundGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-[85%] rounded-full bg-violet-600/35 blur-[100px]" />
      <div className="absolute top-1/3 left-1/2 h-72 w-72 translate-x-[5%] rounded-full bg-sky-500/25 blur-[100px]" />
      <div className="absolute -bottom-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-600/20 blur-[110px]" />
    </div>
  );
}
