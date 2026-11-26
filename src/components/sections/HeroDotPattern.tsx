const DOTS = [
  { top: "8%", left: "58%", w: 10, h: 10, o: 0.15 },
  { top: "14%", left: "72%", w: 36, h: 10, o: 0.18 },
  { top: "20%", left: "50%", w: 10, h: 10, o: 0.12 },
  { top: "22%", left: "88%", w: 18, h: 10, o: 0.2 },
  { top: "30%", left: "66%", w: 10, h: 10, o: 0.15 },
  { top: "34%", left: "80%", w: 44, h: 10, o: 0.22 },
  { top: "40%", left: "92%", w: 10, h: 10, o: 0.18 },
  { top: "46%", left: "60%", w: 10, h: 10, o: 0.1 },
  { top: "50%", left: "86%", w: 28, h: 10, o: 0.2 },
  { top: "56%", left: "70%", w: 10, h: 10, o: 0.14 },
  { top: "60%", left: "94%", w: 10, h: 10, o: 0.16 },
  { top: "66%", left: "56%", w: 10, h: 10, o: 0.1 },
  { top: "70%", left: "78%", w: 38, h: 10, o: 0.2 },
  { top: "76%", left: "90%", w: 10, h: 10, o: 0.15 },
  { top: "82%", left: "64%", w: 10, h: 10, o: 0.12 },
  { top: "86%", left: "82%", w: 22, h: 10, o: 0.18 },
];

export default function HeroDotPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {DOTS.map((dot, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-carmin"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.w,
            height: dot.h,
            opacity: dot.o,
          }}
        />
      ))}
    </div>
  );
}
