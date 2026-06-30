import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

const base = (path: React.ReactNode) =>
  function Icon({ className, ...props }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className ?? "pui-icon"}
        aria-hidden="true"
        {...props}
      >
        {path}
      </svg>
    );
  };

export const ChevronDown = base(<path d="M6 9l6 6 6-6" />);
export const ChevronRight = base(<path d="M9 6l6 6-6 6" />);
export const ChevronLeft = base(<path d="M15 6l-6 6 6 6" />);
export const Check = base(<path d="M5 12l4 4 10-10" />);
export const X = base(<path d="M6 6l12 12M18 6L6 18" />);
export const Search = base(<><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>);
export const Plus = base(<path d="M12 5v14M5 12h14" />);
export const Sun = base(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" /></>);
export const Moon = base(<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />);
export const Info = base(<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>);
export const AlertTriangle = base(<><path d="M10.3 3.3 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>);
export const CheckCircle = base(<><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>);
export const XCircle = base(<><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></>);
export const ArrowRight = base(<path d="M5 12h14M13 6l6 6-6 6" />);
export const Sort = base(<path d="M8 9l4-4 4 4M8 15l4 4 4-4" />);

export function DotsVertical({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? "pui-icon"} aria-hidden="true" {...props}>
      <circle cx="12" cy="5" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="12" cy="19" r="1.6" />
    </svg>
  );
}
