import type { UIStrings } from "../types";

export default {
  nav: { home: "首页", posts: "文章", tags: "分类", about: "关于", archives: "归档", search: "搜索" },
  post: { publishedAt: "发布于", updatedAt: "更新于", sharePostIntro: "分享文章：", sharePostOn: "分享到 {{platform}}", sharePostViaEmail: "通过邮件分享", tagLabel: "标签", backToTop: "回到顶部", tableOfContents: "目录", goBack: "返回", editPage: "编辑文章", previousPost: "上一篇", nextPost: "下一篇" },
  pagination: { prev: "上一页", next: "下一页", page: "页" },
  home: { socialLinks: "社交链接", featured: "精选文章", recentPosts: "最近更新", allPosts: "全部文章" },
  footer: { copyright: "版权所有", allRightsReserved: "保留所有权利。" },
  pages: { tagTitle: "分类", tagDesc: "此分类下的文章", tagsTitle: "所有分类", tagsDesc: "博客文章分类。", postsTitle: "文章", postsDesc: "全部博客文章。", archivesTitle: "归档", archivesDesc: "按时间归档的文章。", searchTitle: "搜索", searchDesc: "搜索博客文章。" },
  a11y: { skipToContent: "跳转到正文", skipTableOfContents: "跳过目录", openMenu: "打开菜单", closeMenu: "关闭菜单", toggleTheme: "切换主题", searchPlaceholder: "搜索文章…", noResults: "没有找到结果", goToPreviousPage: "上一页", goToNextPage: "下一页" },
  notFound: { title: "404 页面未找到", message: "页面不存在", goHome: "返回首页" },
} satisfies UIStrings;
