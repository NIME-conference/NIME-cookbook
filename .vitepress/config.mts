import { defineConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";
// https://vitepress.dev/reference/site-config
const vitePressOptions = defineConfig({
  title: "NIME Cookbook",
  description: "NIME Conference Cookbook",
  srcDir: "src",
  outDir: ".dist",
  base: "/NIME-cookbook/",
  themeConfig: {
    search: { provider: "local" },
  },
  lang: "en-US",
  head: [["link", { rel: "icon", href: "/NIME-cookbook/favicon.ico" }]],
});

const vitePressSidebarOptions = {
  documentRootPath: "/src",
  collapsed: true,
  collapseFromLevel: 2,
  useTitleFromFileHeading: true, // uses #h1 as title
  removePrefixAfterOrdering: true, // Sorts by 1-, 2-, then strips the prefix from the menu text
  prefixSeparator: /^[0-9]+[-\s]+/, // Matches "1-", "01-", or "1 " at the start
  hyphenToSpace: true,
  capitalizeFirst: true,
};

export default defineConfig(withSidebar(vitePressOptions, vitePressSidebarOptions));
