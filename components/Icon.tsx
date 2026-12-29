const paths: Record<string, string> = {
  search: "M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm10 2-4.3-4.3",
  moon: "M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6 6 18",
  spark: "M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.500l5.6-1.9L12 3ZM19 16v4M17 18h4",
  windows: "M4 5.5l7-1v7H4ZM13 4.2l7-1v8.3h-7ZM4 13h7v6.5l-7-1ZM13 13h7v8l-7-1Z",
  download: "M12 3v12m0 0-4-4m4 4 4-4M4 19h16",
  network: "M9 3h6v5H9ZM3 16h6v5H3ZM15 16h6v5h-6ZM12 8v4M6 16v-4h12v4",
  wrench: "M14.5 6.5a4 4 0 0 0 5 5L11 20a2.8 2.8 0 0 1-4-4l8.500-8.500M14.500 6.500a4 4 0 0 1 5-3l-3 3 1 3 3 1 1-2",
  book: "M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2ZM4 21V5M8 7h8",
  wifi: "M2 8.500a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.500 15.500a5 5 0 0 1 7 0M12 19h.01",
  alert: "M12 3 2 20h20ZM12 10v4M12 17h.01",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18Z",
  gauge: "M4 18a9 9 0 1 1 16 0M12 14l4-5",
  package: "M12 3l8 4.500v9L12 21l-8-4.500v-9ZM4 7.500l8 4.500 8-4.500M12 12v9",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  external: "M14 4h6v6M20 4l-9 9M19 14v5H5V5h5",
};
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
