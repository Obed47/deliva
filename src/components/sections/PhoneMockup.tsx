import Logo from "@/components/brand/Logo";
import PhoneMockupDelivery from "@/components/sections/PhoneMockupDelivery";

export default function PhoneMockup() {
  return (
    <div className="mx-auto w-full max-w-[280px]">
      <div className="rounded-[2.5rem] border-[10px] border-navy bg-navy shadow-2xl">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-white">
          {/* Notch */}
          <div className="absolute left-1/2 top-0 z-10 h-5 w-28 -translate-x-1/2 rounded-b-xl bg-navy" />

          {/* Status bar */}
          <div className="flex items-center justify-between bg-carmin px-5 pb-3 pt-6">
            <Logo variant="white" className="scale-90" />
            <span className="text-xs font-semibold text-white">9:41</span>
          </div>

          <PhoneMockupDelivery />
        </div>
      </div>
    </div>
  );
}
