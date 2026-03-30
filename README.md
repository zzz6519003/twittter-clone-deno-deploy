# ChainBird

一个不需要注册登录即可使用的 Twitter 克隆，UI 和信息结构更接近
Twitter/X，主打“链状回复”。

## 功能

- 匿名直接发帖
- 三栏式时间线布局，接近 Twitter/X 桌面端
- 每条推文都有独立详情页
- 回复按父子关系持续向下延展，形成线程链
- 点赞、转发、收藏
- 搜索、趋势、匿名资料页、书签页
- 使用 Deno KV 持久化，适合直接部署到 Deno Deploy

## 本地运行

```bash
deno task dev
```

打开 [http://localhost:8000](http://localhost:8000)。

## 部署到 Deno Deploy

1. 新建一个 Deno Deploy 项目。
2. 入口文件选择 `main.ts`。
3. 启用项目内置的 Deno KV。
4. 部署即可。

## 数据模型

每条推文包含：

- `id`
- `author`
- `content`
- `parentId`
- `createdAt`

其中 `parentId` 为空表示原创帖，否则表示它是某条推文的回复。详情页会展示：

- 向上的祖先链
- 当前推文
- 向下的递归回复树
# twittter-clone-deno-deploy
