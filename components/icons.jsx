export function Icon({ name }) {
  const common = { className: "navIcon", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" };
  switch (name) {
    case "grid":
      return (<svg {...common}><path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" stroke="currentColor" strokeWidth="1.6" /></svg>);
    case "book":
      return (<svg {...common}><path d="M6 19.5c.8-.6 1.9-1 3-1h11V6H9c-1.1 0-2.2.4-3 1v12.5Z" stroke="currentColor" strokeWidth="1.6"/><path d="M6 7c.8-.6 1.9-1 3-1h11v12.5" stroke="currentColor" strokeWidth="1.6" opacity=".6"/></svg>);
    case "check":
      return (<svg {...common}><path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>);
    case "folder":
      return (<svg {...common}><path d="M3.5 7.5h6l2 2h9c.6 0 1 .4 1 1V18c0 .6-.4 1-1 1H4.5c-.6 0-1-.4-1-1V8.5c0-.6.4-1 1-1Z" stroke="currentColor" strokeWidth="1.6"/></svg>);
    case "user":
      return (<svg {...common}><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" stroke="currentColor" strokeWidth="1.6"/><path d="M4 20a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>);
    case "award":
      return (<svg {...common}><path d="M12 15a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z" stroke="currentColor" strokeWidth="1.6"/><path d="M9.5 14.5 8 22l4-2 4 2-1.5-7.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>);
    case "search":
      return (<svg {...common}><path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" strokeWidth="1.6"/><path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>);
    case "bell":
      return (<svg {...common}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7Z" stroke="currentColor" strokeWidth="1.6"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>);
    default: return null;
  }
}
