import { navbar } from "vuepress-theme-hope";

// 精选图标：https://theme-hope.vuejs.press/zh/guide/interface/icon.html#iconfont-%E7%B2%BE%E9%80%89%E5%9B%BE%E6%A0%87
export default navbar([
  { text: "首页", icon: "home", link: "/" },
  {
    text: "学习路径",
    icon: "study",
    children: [
      {
        text: "零基础入门",
        icon: "study",
        link: "/beginner/",
      },
      {
        text: "专四考试",
        icon: "exam",
        link: "/tem4/",
      },
      {
        text: "专八考试",
        icon: "award",
        link: "/tem8/",
      },
      {
        text: "考研规划",
        icon: "school",
        link: "/postgraduate/",
      },
    ],
  },
  {
    text: "知识体系",
    icon: "book",
    children: [
      {
        text: "语法精讲",
        icon: "grammar",
        link: "/grammar/",
      },
      {
        text: "词汇积累",
        icon: "book",
        link: "/vocabulary/",
      },
    ],
  },
  {
    text: "课程服务",
    icon: "creative",
    children: [
      {
        text: "课程体系",
        icon: "note",
        link: "/services/",
      },
      {
        text: "学习规划服务",
        icon: "plan",
        link: "/services/consultation.html",
      },
    ],
  },
  {
    text: "资料中心",
    icon: "resource",
    link: "/resources/",
  },
  { text: "博客", icon: "blog", link: "/blog" },
  {
    text: "关于",
    icon: "info",
    children: [
      {
        text: "关于萨沙俄语",
        icon: "info",
        link: "/intro.html",
      },
      {
        text: "运营与规划",
        icon: "plan",
        link: "/规划说明",
      },
    ],
  },
]);
