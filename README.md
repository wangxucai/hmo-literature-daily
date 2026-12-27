# HMO · Neu5Ac · 牛乳铁蛋白 文献日报 · 公开静态站点

本目录由 `HMO-literature/scripts/build_site.py` 自动生成，是纯静态网页，不依赖后端。

## 本地预览

在 `HMO-literature/site` 目录启动任意静态文件服务器，例如：

```powershell
# 使用 Python 内置服务器（在工作区根目录运行）
python -m http.server 8080 --directory HMO-literature/site
```

然后打开 `http://127.0.0.1:8080/`。

## GitHub Pages

1. 新建一个 **public** 仓库，例如 `hmo-literature-daily`。
2. 把本目录（`HMO-literature/site`）里的全部文件上传到仓库根目录。
3. 在仓库 `Settings → Pages` 中选择 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`。
4. 等待几分钟后访问 `https://<用户名>.github.io/<仓库名>/`。

也可以在 `HMO-literature/` 下配置 `deploy.json`（参考 `deploy.example.json`），然后运行：

```powershell
.\HMO-literature\run_hmo.cmd deploy-github
```

脚本会通过 GitHub API 创建/更新仓库并开启 Pages。`deploy.json` 含 token，请勿外传。

## Cloudflare Pages

1. 打开 Cloudflare Pages，创建一个新项目。
2. 选择直接上传（Direct Upload）或连接 Git 仓库。
3. 上传/构建设置为 `HMO-literature/site` 目录，无需构建命令。
4. 部署后 Cloudflare 会给出一个 `*.pages.dev` 链接。

## 每日更新

每日任务生成新报告后，重新运行 `build_site.py` 即可更新 `site/`。如果使用 GitHub Pages/Cloudflare Pages，需要把更新后的 `site/` 再次部署（或配置自动部署流程）。

公开站点默认带有 `noindex` 和 `robots.txt`，不会被搜索引擎索引；如需公开搜索收录，可删除这两处限制。
