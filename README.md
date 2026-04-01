# AI Coding Skills

本项目包含了一系列为各种 AI 编程助手优化过的高质量 AI Coding Skills。这些 Skills 可以显著提升 AI 在代码编写、性能优化和 Token 管理方面的表现。

## 🚀 支持的工具

本项目支持以下 AI 编程助手的自动化安装：

- **Antigravity**
- **OpenCode**
- **Codex**
- **Roo Code** (Roo Cline)
- **Claude Code**
- **Trae**

## 📦 快速安装

你可以直接通过 `npx` 一键安装这些 Skills：

### 全局安装 (Global)

将 Skills 安装到各个工具的全局配置目录中：

```bash
npx XiaomingX/ai-coding-skills
```

### 本地安装 (Local)

将 Skills 安装到当前项目目录中（推荐用于特定项目的规范定制）：

```bash
npx XiaomingX/ai-coding-skills --local
```

### 指定工具安装

如果你只想为特定的工具进行安装，可以使用 `--tool` 参数：

```bash
npx XiaomingX/ai-coding-skills --tool claude
```

支持的工具 ID：`antigravity`, `opencode`, `codex`, `roocode`, `claude`, `trae`。

## 🛠 包含的 Skills

| Skill 名称 | 说明 |
| :--- | :--- |
| **core-dev-rules** | 核心开发规范，涵盖 Next.js 16, TypeScript 和 Python 3.11 |
| **performance-optimization** | Vercel 官方推荐的 React/Next.js 性能优化最佳实践 |
| **token-optimization** | 旨在减少冗余 Token 消耗，提高 AI 响应效率的规范 |

## 📖 使用说明

### Claude Code / Trae
对于 Claude Code 和 Trae（项目级），安装脚本会将所有 Skill 内容合并到 `CLAUDE.md` 或 `.trae/project_rules.md` 文件中。如果文件已存在，脚本会通过 `<!-- SKILLS START -->` 标记进行安全更新。

### Roo Code / Antigravity / Codex / OpenCode
对于这些工具，脚本会创建对应的 `skills` 或 `rules` 目录，并将每个 Skill 作为一个独立的 Markdown 文件/文件夹放入其中。

## 🤝 贡献

欢迎提交 PR 或 Issue 来完善这些 Skills。如果你希望支持更多的 AI 工具，也欢迎提交反馈！
