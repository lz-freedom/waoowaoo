# OpenFang 全站风格重构（一次性大版本）

## Goal
对标 openfang.sh 的视觉与交互风格，完成全站 UI/UX 重构；保留现有业务交互与信息架构，不修改后端 API 契约。

## Requirements
- 全站视觉 100% 对标 OpenFang 设计语言（卡片圆角、线条、配色、字体、层级、动效）。
- 支持深浅双主题：深色严格对标 OpenFang；浅色基于同一语义 token 派生。
- 提供可见主题切换器，并持久化用户偏好。
- 统一重构基础 UI 组件（Button/Card/Input/Textarea/Select/Dialog/Badge 等），移除分散样式债。
- 覆盖全部入口页面与复杂工作台模块（script/storyboard/video/voice/assets/editor）。
- 允许结构化重构（组件拆分/样式去重），但不得改变业务行为。

## Acceptance Criteria
- [ ] globals.css 完成 dark/light 语义 token 重建（bg/text/border/accent/radius/shadow/motion）。
- [ ] layout 注入无闪烁主题初始化脚本，首屏不闪。
- [ ] 新增 ThemeMode/useTheme/ThemeToggle，并完成 Navbar/设置页可见切换入口。
- [ ] 7 个入口页（首页、登录、注册、workspace、project、asset-hub、profile）完成新风格改造。
- [ ] 工作台复杂模块完成统一风格替换（卡片/工具栏/表单/弹窗/状态）。
- [ ] 通过 lint + typecheck。
- [ ] 新增主题相关单测（持久化、初始化、切换行为）。
- [ ] 完成关键页面双主题视觉回归与核心流程冒烟。

## Technical Notes
- 前端实现栈：Next.js + Tailwind v4 + shadcn/ui。
- 字体策略：英文 Geist / Geist Mono，中文 Noto Sans SC。
- 严格禁止 any，边界数据按 unknown 收敛。
- 禁止引入回退逻辑掩盖问题，保持显式失败。
