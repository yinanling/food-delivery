# 味来 · 校园外卖演示

味来是一个可以在本机跑起来的校园外卖演示，场景是虚构的临江大学。给计算机专业同学做演示和二次开发。界面是中文的，数据放在本地 SQLite 文件里，不需要注册云数据库，也不会调用付费接口。

用它能走完这条链路：注册或登录 → 搜索菜品 → 加入购物车 → 改数量 → 填写宿舍地址 → 模拟下单 → 在订单里回看。

## 技术栈

- [Next.js](https://nextjs.org/)（App Router）+ React + TypeScript
- Tailwind CSS 和 [shadcn/ui](https://ui.shadcn.com/)
- Node.js 自带的 SQLite（`node:sqlite`），数据文件是 `data/weilai.db`
- 密码用 Node 的 `scrypt` 做哈希，登录状态写在 HttpOnly Cookie 里，并在数据库的 `sessions` 表保存

## 环境要求

- Node.js **22.13 或更高**（需要内置 SQLite）
- npm

可以先确认版本：

```bash
node -v
```

## 安装

在项目目录执行：

```bash
npm install
```

## 运行

```bash
npm run dev
```

浏览器打开 [http://localhost:43123](http://localhost:43123)。

请用上面的 npm 脚本启动。脚本里带了 `--experimental-sqlite`，这是当前 Node 22 使用内置 SQLite 需要的开关。直接运行 `next dev` 会打不开数据库。

生产模式：

```bash
npm run build
npm start
```

`npm start` 同样监听 `43123` 端口。要换端口，改 `package.json` 里的 `--port`。

## 账号

没有预置账号，页面上也不会提供现成的用户名和密码。第一次使用请打开注册页，自己创建一个账号。用户名 3 到 20 位，密码至少 6 位。注册成功会直接登录。

## 建议试用的流程

1. 打开首页，用搜索框搜「牛肉」或「奶茶」，也可以点分类。
2. 没有账号就去注册：用户名 3 到 20 位，密码至少 6 位。注册成功会直接登录。
3. 进入一家商家，把菜加入购物车。未登录时会先跳到登录页。
4. 打开购物车，改数量或删除。刷新页面，菜还在（存在这个登录用户的数据库记录里）。
5. 去结算，填写收货人和 11 位手机号，地址例如「临江大学 3 号宿舍楼 512」。
6. 点「确认下单（模拟支付）」。没有真实扣款，订单状态是「商家已接单」。
7. 在「我的订单」里打开详情。退出后再登录，订单还在。

如果某一家没到起送价，结算按钮不可用，页面会写还差多少。购物车里有多家店时，会拆成多笔订单，配送费分别计算。

## 重置数据

商家和菜品写在 `src/data/catalog.ts`。

- 第一次启动，或数据库里还没有这家店的 `slug` 时，会把菜单写进 `data/weilai.db`。
- 已经写入的菜不会在重启时被覆盖。改了已有价格、想整库重来，先停掉服务，删除 `data/weilai.db`（以及旁边的 `-wal` / `-shm` 文件，如果有），再 `npm run dev`。
- 删库会同时清掉自己注册的用户和订单。商家和菜品会在下次启动时重新写入。

## 代码从哪读

| 路径 | 内容 |
| --- | --- |
| `src/app/` | 页面：首页、商家、菜品、搜索、购物车、结算、订单、登录注册 |
| `src/components/` | 页头、菜品列表、购物车数量、表单 |
| `src/components/ui/` | shadcn/ui 按钮、输入框等基础组件 |
| `src/actions/` | 服务端动作：登录注册、改购物车、下单 |
| `src/lib/db.ts` | 建表、种子数据、查询。SQL 都用参数绑定 |
| `src/lib/auth.ts` | 从 Cookie 读当前用户 |
| `src/lib/password.ts` | 密码哈希和校验 |
| `src/lib/validators.ts` | 注册、登录、结算的输入校验 |
| `src/data/catalog.ts` | 示例商家和菜单 |

## 检查

```bash
npm test
npm run lint
```

`npm test` 用 Node 自带测试跑密码、校验、起送价和一次完整下单，不需要先启动网站。

## 可以接着改的地方

- 在 `src/data/catalog.ts` 加一家店或一道菜
- 给订单加「配送中 / 已送达」状态
- 做优惠券、评价，或一个简单的商家后台
- 地址簿：把常用宿舍地址存到 `users` 表
