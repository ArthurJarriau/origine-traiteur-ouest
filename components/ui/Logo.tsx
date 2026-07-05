export function Logo() {
  return (
    <div className="flex items-center gap-[13px]">
      <div className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full border-[1.5px] border-brown-900 font-display text-xl font-bold">
        O
      </div>
      <div className="leading-none">
        <div className="font-display text-[21px] font-bold tracking-[0.02em]">
          ORIGINE&nbsp;TRAITEUR
        </div>
        <div className="mt-[3px] text-[10.5px] font-semibold tracking-[0.42em] text-orange">
          O&nbsp;U&nbsp;E&nbsp;S&nbsp;T
        </div>
      </div>
    </div>
  );
}

export function LogoCompact() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full border-[1.5px] border-brown-900 font-display text-[18px] font-bold">
        O
      </div>
      <div className="font-display text-[18px] font-bold tracking-[0.02em]">
        ORIGINE TRAITEUR <span className="text-orange">OUEST</span>
      </div>
    </div>
  );
}
