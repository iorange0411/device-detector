# 发布到 npm（维护者文档）

本项目使用 GitHub Actions 自动发布到 npm，发布凭证通过 GitHub Secrets 注入，不会写入仓库文件，也不会出现在日志里（除非你手动打印）。

## 准备：创建 npm Token

在 npmjs.com 的 Access Tokens 创建 Token：

- Classic token：选择 Automation
- Granular token：需要具备 publish 权限，并启用可用于发布的 2FA 绕过（bypass 2FA）

不要把 token 写进代码、README、Issues、CI 日志或聊天记录。

## 配置：GitHub Secrets

仓库 → Settings → Secrets and variables → Actions → New repository secret：

- Name：NPM_TOKEN
- Value：上一步创建的 token

## 触发发布：打 tag

发布工作流文件：.github/workflows/release.yml

触发条件：推送 tag `v*`，并要求 tag 与 `package.json` 的 `version` 完全一致。

推荐流程：

1) 本地修改版本号（任选一种方式）

- 手动改 `package.json` 的 version
- 或执行 `npm version patch|minor|major`（会生成 tag）

2) 推送提交与 tag

- `git push <remote> main --follow-tags`

3) 在 GitHub Actions 查看 Release 工作流执行结果

发布成功后，可用：

- `npm view @h2orange/device-detector version --registry https://registry.npmjs.org/`

## 常见失败与处理

- 403 / requires bypass 2fa：token 不是 Automation，或 granular token 没启用 bypass 2FA
- 403 / forbidden：scope 无权限（包名不在你的账号/组织下）
- version 已存在：需要升级 `package.json` 版本号再发布
- 发布到了镜像源：确保 registry 使用 `https://registry.npmjs.org/`（本项目已在 package.json 的 publishConfig 指定）
