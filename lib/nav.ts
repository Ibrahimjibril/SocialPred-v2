export const NAV = [
  { href: "/", label: "Home" },
  { href: "/markets", label: "Markets" },
  { href: "/intelligence", label: "Intelligence" },
  { href: "/communities", label: "Communities" },
  { href: "/profile", label: "Profile" },
] as const;

// Added to the menu in Phase 7 (wallet, faucet, history, notifications, settings, help).
export const MENU_LATER = ["Wallet", "Devnet Faucet", "My Predictions", "Transaction History", "Notifications", "Settings", "Help"];
