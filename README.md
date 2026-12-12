# caizhaosd 的个人知识库

> Learn anything that sparks your interest, explore every uncharted territory, welcome to my Knowledge Base, my journey of learning and growth

这里收录我在空间感知、地图制图和编程方面整理的学习笔记。站点使用 Jekyll 构建，目标地址为 [caizhaosd.github.io](https://caizhaosd.github.io/)。

打开站点直接进入一篇笔记。在 [_config.yml](_config.yml) 中修改 `start_note` 即可更换起始文章，填写仓库内的 Markdown 文件路径。文件不存在时会打开全部笔记目录。

## 从一篇笔记开始

| 方向 | 入门笔记 |
| --- | --- |
| SLAM | [绕一圈回到起点，轨迹为什么没闭合？](knowledge/slam/loop-closure.md) |
| GIS | [地图上的一个单位有多长？](knowledge/gis/coordinate-systems.md) |
| Python | [用 Python 计算一段轨迹的长度](knowledge/python/path-length.md) |
| 数学基础 | [先旋转还是先平移？](knowledge/mathematics/rigid-transform.md) |
| 3DGS | [两个高斯重叠时，像素是什么颜色？](knowledge/3dgs/alpha-blending.md) |
| 测绘制图 | [从等高线读出一段山坡的坡度](knowledge/mapping/contours.md) |

[问题记录](problems/) 收录图层错位、文件路径和轨迹拼接的排查方法。按 `/` 可以在目录里搜索标题、文件名、分类和摘要，用空格分隔多个关键词。按 Enter 打开首条结果，按 Esc 清除筛选。手机上点左上角的目录按钮即可切换笔记。

## 在 GitHub 网页上写文章

在对应的 `knowledge/<主题>/` 目录或 `problems/` 目录下，通过 **Add file → Create new file** 新建 Markdown 文件。文件名可用小写英文和连字符，例如 `reading-csv.md`。保留目录原有的 `index.html`。

将下面的内容放在文件开头，按实际情况替换标题、主题、更新日期、摘要和正文。

```markdown
---
layout: note
label: 读取 CSV
title: 读取带表头的 CSV 文件
topic: python
updated: "2026-12-12"
summary: 用 csv.DictReader 按字段名读取坐标。
---

## 要解决的问题

怎样在列顺序发生变化时，仍然正确读出经纬度？
```

`label` 是目录中的简短名称，省略时显示文章标题。`topic` 可填 `slam`、`gis`、`python`、`mathematics`、`3dgs` 或 `mapping`。问题记录也使用同样的格式。构建时按目录区分笔记与问题，按更新日期倒序排列，自动更新计数和搜索结果。

## 修改个人信息

| 文件 | 内容 |
| --- | --- |
| [个人资料](_data/profile.yml) | 昵称、GitHub 主页和自我介绍 |
| [学习进度](_data/progress.yml) | 分类名称、介绍和下一步练习。收录篇数按文件统计 |
| [比赛荣誉](_data/honors.yml) | 按注释示例填写可公开的比赛、年份、奖项、分工与链接 |
| [站点配置](_config.yml) | 网站标题、描述、网址和路径 |

[index.html](index.html) 仅用于跳转。通用页面模板在 [_layouts/](_layouts/)，侧栏目录在 [_includes/tree.html](_includes/tree.html)。样式和脚本在 [assets/](assets/)。

## 预览与发布

已安装 Ruby 和 Bundler 的环境可以在仓库根目录运行以下命令。

```sh
bundle install
bundle exec jekyll serve
```

打开 <http://localhost:4000/> 查看站点。修改 `_config.yml` 后需要重启预览。直接双击源码中的 HTML 文件无法渲染 Liquid 模板。

如使用 GitHub Pages 从分支发布，将站点源码合入 `main`，并在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，来源设为 `main` 的 `/ (root)`。构建完成后访问站点地址。无需提交本地生成的 `_site/`。
