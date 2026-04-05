# GitHub Pages 发布说明（大白话）

## 现在这个项目离上线还差什么

其实已经差得不多了。

你现在这个仓库已经有：

- 可运行的 VuePress 项目
- 自动构建工作流
- 自动发布到 `gh-pages` 分支的配置

真正还需要做的，通常只剩 3 件事：

1. 把最新代码推到 GitHub
2. 打开 GitHub Actions 的写权限
3. 在 Pages 里把站点来源选成 `gh-pages`

## 第一步：把代码推上去

在项目目录运行：

```bash
git push
```

如果推送成功，GitHub 就会自动开始构建网站。

## 第二步：打开 Actions 写权限

去你的仓库页面：

`Settings -> Actions -> General`

往下拉，找到：

`Workflow permissions`

选择：

`Read and write permissions`

然后点保存。

大白话解释：

这一步就是告诉 GitHub：

“我允许你这个自动机器人帮我把网站发布到分支里。”

如果不开这个，工作流最后一步很容易失败。

## 第三步：设置 Pages 来源

去：

`Settings -> Pages`

选择：

- Source: `Deploy from a branch`
- Branch: `gh-pages`
- Folder: `/ (root)`

保存。

## 第四步：等几分钟

然后你去：

`Actions`

看最新那次工作流是不是绿色勾。

如果是绿色勾，说明发布成功。

## 第五步：访问网站

你的网址会是：

[https://qingchun2021.github.io/sashayeyu-web/](https://qingchun2021.github.io/sashayeyu-web/)

## 如果失败，最常见就是这两个原因

### 原因 1：没有开写权限

现象：

- 工作流最后一步失败
- 日志里经常看到 `exit code 128`

### 原因 2：还没选 Pages 分支

现象：

- `gh-pages` 分支明明已经有了
- 但是网站还是 404

## 一句话总结

发布 GitHub Pages，最短就是这三步：

1. `git push`
2. 开 `Read and write permissions`
3. Pages 选择 `gh-pages`
