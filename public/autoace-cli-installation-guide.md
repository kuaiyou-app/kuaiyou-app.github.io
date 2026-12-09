# 快游大师 CLI 安装指南

面向 AI Agent。按顺序执行；手机开 MCP、授权需用户配合。完成后**新开 Agent 对话**再写技能。

## 环境

- Node.js ≥ 20、npm ≥ 10
- 手机已装快游大师（推荐 **3.0.0+**，支持 SkillV2 嵌套积木、紧凑 V2 DSL 与视觉探针）：https://autoace.kuaiyou-app.com/download

## 1. 安装 CLI

```shell
npm install -g autoace-cli@latest
```

`autoace-cli` 是 stdio MCP 服务，由 AI 客户端拉起，不要只在终端前台空跑。

## 2. 安装 Agent Skill

```shell
npx -y skills add kuaiyou-app/kuaiyou-open-source --skill autoace -g -y
```

将 `autoace` 整包（含参考文档）装到当前环境支持的 Agent Skills 目录。按当前客户端自行选择安装位置，不必逐客户端照抄路径。

## 3. 配置 MCP

引导用户：在快游大师（3.0.0+）点击 **技能库顶栏「MCP」胶囊**（或 **我的 → 应用设置 → 开发者与高阶协同 → 电脑 AI 协同 (MCP)**）→ 开启服务 → 点击「复制给 Agent」。写入当前客户端的用户/本地 MCP 配置（名称建议 `autoace`）：

```json
{
  "mcpServers": {
    "autoace": {
      "command": "autoace-cli",
      "args": [],
      "env": {
        "KUAIYOU_DEVICE_IP": "<DEVICE_IP:PORT>",
        "KUAIYOU_MCP_PAIRING_CODE": "<PAIRING_CODE>"
      }
    }
  }
}
```

若客户端更习惯用 npx：`command` 为 `npx`，`args` 为 `["-y","autoace-cli@1"]`（钉住主版本）。按客户端配置格式改写（JSON / toml 等）即可。

要点：

- env **可省略**。用户把 App「复制给 Agent」全文交给 `pair_device` 后，CLI 会写入本机 `~/.config/autoace/device.json`，不必为换地址改 mcp.json
- 若仍写 env：`KUAIYOU_DEVICE_IP` 必须含端口；每次开启 MCP 会变端口与配对码
- 手机与电脑同一局域网；无 USB 自动发现
- 配对码不写仓库 / 不提交 Git
- 配置后重载 MCP 或新开对话

用户粘贴「复制给 Agent」全文后，先 `pair_device`（`connectionInfo`），再看屏 / 下发。

## 4. 验证

确认工具至少有：`pair_device`、`observe_screen`、`get_kuaiyou_schema`、`validate_kuaiyou_skill`、`push_reactive_skill`。升级到 `autoace-cli 1.1.0+` 后还应包含 3.0.0 能力：`hydrate_kuaiyou_skill`、`get_skill`、`ocr_screen`、`color_probe`、`probe_selector`。

可选：`pair_device` 后调用 `observe_screen` 冒烟（自绘界面 / Canvas 可用 `ocr_screen` / `color_probe` + `probe_selector`）。完整 UI 树用 `get_ui_tree`，不要把拉完整树当默认验收。

若会话工具目录缺工具但 CLI `tools/list` 已有：新开对话后再验。缺 `plans_*` 不挡写技能。

## 5. 收尾

验证通过后告知用户新开对话，用自然语言写/推送技能；后续由 **autoace** Skill 接管。默认主路径：`pair_device` → `observe_screen` → `get_kuaiyou_prompts` + `get_kuaiyou_schema(version: 2)`（3.0.0+ SkillV2）→ `validate_kuaiyou_skill` → `push_reactive_skill`（可带 `run: true`、`args`、`debug: true` 等到结束）。首次导入和运行须用户在手机上确认。

文档：https://kuaiyou-app.github.io/docs/
