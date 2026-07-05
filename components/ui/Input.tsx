import { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const fieldClasses =
  "w-full rounded-[4px] border-[1.5px] border-brown-900/20 bg-white px-4 py-[15px] text-[15px] text-brown-900";

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-[10px] block text-[13px] font-semibold tracking-[0.04em] text-brown-400 uppercase">
      {children}
    </label>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${fieldClasses} ${props.className ?? ""}`} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`${fieldClasses} resize-y leading-[1.6] ${props.className ?? ""}`}
    />
  );
}
