# 网页细节优化

把网页设计反馈转成有依据的修改：找准排版、组件比例、响应式和交互问题，保留网站原有风格，并验证修改结果。

**[阅读 Skill 正文](SKILL.md)** · **[视觉调整方法](references/visual-decisions.md)** · **[下载完整安装包](https://github.com/zoeke-design/webpage-detail-optimization/raw/refs/heads/main/webpage-detail-optimization.zip)**

## 能帮你减少什么困难

- **减少反复解释**：将拥挤、松散、不协调等反馈拆成具体的检查与调整方向。
- **减少无依据改版**：借鉴参考中的相关特点，沿用既有品牌与组件规则。
- **减少试错覆盖**：区分样式来源、布局限制、图标留白及状态错误，修复原因。
- **减少遗漏与返工**：按修改范围复测长文案、窄屏、键盘操作和相关交互。

适合已有网页精修与新页面细节验收。通用方法不绑定品牌、行业或固定模板。

## 内容与案例

| 内容 | 查看 |
| --- | --- |
| 入口、工作顺序与范围约束 | [SKILL.md](SKILL.md) |
| 参考迁移、视觉反馈、只改内容 | [视觉取舍方法](references/visual-decisions.md) |
| 根因定位、修改契约、最小回归集合 | [诊断与回归](references/diagnosis-and-regression.md) |
| 营销、工具、文档页面的不同重点 | [页面场景](references/presets.md) |
| 浏览器检查、适用标准及工具用法 | [验证协议](references/browser-verification.md) |
| 问题代码、修复与验收条件 | [实践案例](references/practice-cases.md) |

下载后，用浏览器打开 `examples/` 下的 HTML 文件查看可运行案例。文件自带样式与脚本，不需要安装依赖或连接外部接口；GitHub 文件页面显示源码，不直接运行 HTML。

- `layout-cases.html`：窄屏溢出、按钮比例、同级标题的前后对照与实时测量。
- `interaction-cases.html`：快速切换后旧结果覆盖新选择的前后对照。
- `page-checks.html`：工具页、文档页、内容替换的 9 项组合检查，可切换宽度并注入示例故障。

内置案例属于合成测试样本。三个宽度下的组合检查通过，且故障注入能检出预设错误；这些结果不代表真实网站已通过验收，也不证明完整无障碍、跨浏览器兼容性或实际转化效果。

## 安装到 Codex

1. 下载上方的完整安装包并解压，得到 `webpage-detail-optimization` 文件夹。
2. 将整个文件夹放入个人 Skills 目录：macOS / Linux 为 `~/.agents/skills/`；Windows 为 `%USERPROFILE%\.agents\skills\`。
3. 检查目录层级：`webpage-detail-optimization/SKILL.md` 应直接位于该 Skills 目录下，避免重复嵌套。若列表未刷新，重启 Codex 后查看。

只在某个项目使用时，也可放入项目的 `.agents/skills/webpage-detail-optimization/`。

已有旧版时，用新版文件夹替换旧版文件夹，避免保留两份同名 Skill。

## 使用

提供页面文件、截图或参考链接，以及希望保留的设计约束。例如：

```text
使用 $webpage-detail-optimization，
检查这个页面的文字层级、按钮比例和窄屏表现，
沿用现有配色和布局，只修改发现的问题。
```

也可以限定为内容修改：

```text
使用 $webpage-detail-optimization，
根据提供的内容替换页面文案，保留现有 UI，
检查长文案换行和按钮目标是否仍正确。
```

## 维护时自检

在 Skill 文件夹内运行：

```sh
node scripts/check-helpers.cjs
```

检查器使用模拟 DOM 验证辅助函数并检查案例脚本语法，无需安装依赖。实际渲染和交互仍需在浏览器中验证；目标网站的结果应单独记录。
