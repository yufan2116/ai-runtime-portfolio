# 项目内容（Schema v1.0）



标准模板：**`project.template.json`**



## 新增项目



1. 复制 `project.template.json` → `your-slug/project.json`

2. 填写 `id` / `slug` / `title` / `summary` 等（`slug` 建议与文件夹名一致）

3. 放入 `cover.png`、`screenshots/` 等资源（勿使用已废弃的 `gallery/` 目录）



**无需手动编辑 `index.json`**：开发或构建时 Vite 会自动扫描本目录下所有含 `project.json` 的子文件夹并更新清单。



## 字段说明



| 块 | 用途 |

|----|------|

| `summary` | 一句话、短描述、痛点、方案 |

| `role` | 我的角色（详情页） |

| `sections[]` | 详情正文模块（text / architecture / features / challenges） |

| `highlights` | 列表卡片标签 |

| `features` | 详情「功能特性」 |

| `runtime` | 可选，AI Runtime 增强 UI（状态机 / Timeline） |

| `interview` | 面试自述与 Q&A |



旧版扁平字段（`oneLine`、`description` 等）仍会被自动转换为 v1.0。

