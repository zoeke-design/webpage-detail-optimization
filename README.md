# 网页细节优化

将网站目标、视觉参考和设计反馈转化为具体的设计调整，帮助设计新页面或优化现有网站。

## 可以解决什么

- 梳理内容优先级，减少重复与信息拥挤。
- 统一排版、颜色、间距、按钮和图标规范。
- 根据使用场景改善布局、响应式表现与交互反馈。
- 将设计反馈转成可观察、可验证的调整。
- 检查实际渲染与使用路径，逐轮完善页面。

这是一个通用的设计工作流 skill，不包含特定品牌、项目或固定页面模板。

## 文件结构

```text
webpage-detail-optimization/
├── SKILL.md
└── agents/
    └── openai.yaml
```

## 安装到 Codex

下载本仓库（Code → Download ZIP），解压后将仓库文件夹命名为 `webpage-detail-optimization`。

将整个文件夹放入个人 Skills 目录：

- macOS / Linux：`~/.agents/skills/`
- Windows：`%USERPROFILE%\.agents\skills\`

安装后的文件位置应为 `~/.agents/skills/webpage-detail-optimization/SKILL.md`，避免多套一层文件夹。

也可以安装到单个项目的 `.agents/skills/webpage-detail-optimization/`，供该项目使用。

如果技能列表没有更新，重启 Codex 后再查看。

## 使用

在对话中明确调用 skill，并提供网页文件、截图、参考链接或设计需求：

```text
使用 $webpage-detail-optimization，
检查这个页面的信息层级、组件一致性和窄屏表现，
给出调整方向并按确认的范围实施。
```

也可以指定更小的范围：

```text
使用 $webpage-detail-optimization，
只优化按钮、文字层级和间距，沿用现有配色。
```

提供目标受众、主要任务和需要保留的设计约束，有助于更快确定方向。

完整工作流见 [SKILL.md](SKILL.md)。
