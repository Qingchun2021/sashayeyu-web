import { sidebar } from "vuepress-theme-hope";

// 精选图标：https://theme-hope.vuejs.press/zh/guide/interface/icon.html#iconfont-%E7%B2%BE%E9%80%89%E5%9B%BE%E6%A0%87
export default sidebar({
  "": [
    // 俄语入门
    {
      text: "🎯 俄语入门",
      icon: "study",
      prefix: "/beginner/",
      link: "/beginner/",
      collapsible: true,
      children: "structure",
    },
    // 专四考试
    {
      text: "📝 俄语专四",
      icon: "exam",
      prefix: "/tem4/",
      link: "/tem4/",
      collapsible: true,
      children: "structure",
    },
    // 专八考试
    {
      text: "🏆 俄语专八",
      icon: "award",
      prefix: "/tem8/",
      link: "/tem8/",
      collapsible: true,
      children: "structure",
    },
    // 俄语考研
    {
      text: "🎓 俄语考研",
      icon: "school",
      prefix: "/postgraduate/",
      link: "/postgraduate/",
      collapsible: true,
      children: "structure",
    },
    // 语法精讲
    {
      text: "📖 语法精讲",
      icon: "grammar",
      prefix: "/grammar/",
      link: "/grammar/",
      collapsible: true,
      children: "structure",
    },
    // 词汇积累
    {
      text: "📚 词汇积累",
      icon: "book",
      prefix: "/vocabulary/",
      link: "/vocabulary/",
      collapsible: true,
      children: "structure",
    },
    // 学习资源
    {
      text: "🛠️ 学习资源",
      icon: "resource",
      prefix: "/resources/",
      link: "/resources/",
      collapsible: true,
      children: "structure",
    },
    {
      text: "💼 课程服务",
      icon: "creative",
      prefix: "/services/",
      link: "/services/",
      collapsible: true,
      children: "structure",
    },
    // 博客文章
    {
      text: "📰 博客文章",
      icon: "blog",
      prefix: "/_posts/",
      link: "/blog",
      collapsible: true,
      children: "structure",
    },
  ],
});
