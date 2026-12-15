# 字芽 Hanzi Sprout

面向海外华人家庭和中文学习者的可打印中文识字卡介绍页。页面为纯静态站点，包含 10 套主题识字卡、使用步骤、适用人群、价格和邮件订购方式。

支持英文 / 中文切换，默认英文。

## 页面内容

- 10 套识字卡主题：人与自然、数字与身体、我的家庭、动物朋友等
- 每套 16 个基础汉字，含拼音、英文、笔顺、描红和游戏
- 每套卡片提供独立预览弹窗
- 通过邮件联系购买，付款后发送 PDF

## 项目结构

```text
.
├── index.html                 页面结构
├── styles.css                 样式与响应式布局
├── script.js                  语言切换、预览弹窗、复制邮箱等交互
├── assets/                    示例图片
│   ├── sample-cover.png
│   ├── sample-flashcards.png
│   ├── sample-guide.png
│   └── sample-tracing.png
└── README.md
```

## 本地预览

无需构建。进入项目目录后启动任意静态文件服务器，例如：

```bash
python -m http.server 8088
```

然后打开：

```text
http://127.0.0.1:8088/index.html
```

不要直接用 `file://` 打开，部分浏览器会限制本地资源加载。

## 部署到 GitHub Pages

1. 打开仓库的 `Settings → Pages`
2. 在 **Build and deployment** 中：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main`
   - **Folder** 选择 `/(root)`
3. 点击 **Save**
4. 等待构建完成后访问：

```text
https://noldor-orc.github.io/HANZI-SPROUT/
```

## 联系方式

邮箱：`noldorking@126.com`
