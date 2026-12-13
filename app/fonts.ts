import { Fira_Code } from "next/font/google";

// Shared by the root layout and global-error, which renders its own document.
export const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-fira-code",
});
