/**
 * Single source of truth for desktop navigation order, taskbar labels,
 * and utility shortcuts in Pratik OS.
 *
 * Desktop shortcut order:
 *   1. This PC (Home)
 *   2. My Projects
 *   3. Articles
 *   4. About Me
 *   5. Contact
 *   + Snake (dedicated desktop utility shortcut)
 */

export type NavRouteId = "home" | "projects" | "articles" | "about" | "contact";

export interface NavItem {
  id: NavRouteId;
  label: string;
  mobileLabel: string;
  ariaLabel: string;
  windowTitle: string;
  href: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "home",
    label: "This PC",
    mobileLabel: "Home",
    ariaLabel: "Home — This PC",
    windowTitle: "Welcome",
    href: "/",
    description: "Main desktop overview and introduction",
  },
  {
    id: "projects",
    label: "My Projects",
    mobileLabel: "Projects",
    ariaLabel: "My Projects — Project Explorer",
    windowTitle: "Project Explorer",
    href: "/projects",
    description: "Structured technical artifacts and BI work",
  },
  {
    id: "articles",
    label: "Articles",
    mobileLabel: "Articles",
    ariaLabel: "Articles — Signal Tiles",
    windowTitle: "Articles — Signal Tiles",
    href: "/articles",
    description: "Unified tile-based editorial library",
  },
  {
    id: "about",
    label: "About Me",
    mobileLabel: "About",
    ariaLabel: "About Me — System Properties",
    windowTitle: "System Properties — About Me",
    href: "/about",
    description: "Background, experience, skills, and education",
  },
  {
    id: "contact",
    label: "Contact",
    mobileLabel: "Contact",
    ariaLabel: "Contact — Mail Composer",
    windowTitle: "Contact — Mail & Outreach",
    href: "/contact",
    description: "Send a message, connect, or request resume",
  },
];

export const SNAKE_SHORTCUT = {
  id: "snake",
  label: "Snake",
  mobileLabel: "Snake",
  ariaLabel: "Open LCD Snake game",
  windowTitle: "LCD Snake — snake.exe",
  description: "Classic monochrome pixel arcade game",
} as const;

export const SNAKE_COMMANDS = new Set(["snake", "nokia", "3310", "snake.exe"]);

export function getNavItemByPathname(pathname: string): NavItem {
  if (pathname.startsWith("/projects")) {
    return NAV_ITEMS.find((i) => i.id === "projects")!;
  }
  if (pathname.startsWith("/articles")) {
    return NAV_ITEMS.find((i) => i.id === "articles")!;
  }
  if (pathname.startsWith("/about")) {
    return NAV_ITEMS.find((i) => i.id === "about")!;
  }
  if (pathname.startsWith("/contact")) {
    return NAV_ITEMS.find((i) => i.id === "contact")!;
  }
  return NAV_ITEMS[0];
}
