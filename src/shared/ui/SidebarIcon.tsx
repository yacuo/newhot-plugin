/** Sidebar icon: single-color currentColor, same visual weight as the host nav. */

interface SidebarIconProps {
  size?: number
  active?: boolean
}

export function SidebarIcon({ size = 16 }: SidebarIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3c.6 3.2-1.4 4.4-2.7 5.8C8 10.2 7 11.5 7 13.5A5 5 0 0 0 17 14c0-2.1-1-3.5-2.2-4.9C13.5 7.6 12.4 6.2 12 3Z" />
      <path d="M12 21a3 3 0 0 1-3-3c0-1.6 1.6-2.4 3-4.5 1.4 2.1 3 2.9 3 4.5a3 3 0 0 1-3 3Z" />
    </svg>
  )
}
