// 第3组续：环境与配置
const GROUP3B = {
  cards: [
    {
      id: 'deps', name: '项目依赖', en: 'Dependencies',
      tutorial: {
        brief: '你的项目需要用到的第三方代码库，记录在 package.json 中。',
        analogy: '就像做菜需要的食材清单——你的项目依赖这些"食材"才能运行。',
        usage: '一个 Next.js 项目可能依赖 react、next、axios、tailwindcss 等几十个包。',
        code: '// package.json 中的依赖\n"dependencies": {\n  "react": "^18.2.0",    // 运行时需要\n  "next": "^14.0.0"\n},\n"devDependencies": {\n  "eslint": "^8.0.0"     // 只在开发时需要\n}',
        patterns: 'package.json（清单）+ package-lock.json（版本锁定）+ node_modules（实际代码）。',
        confusion: '绝不要把 node_modules 提交到 Git！它可以通过 npm install 从 package.json 重新生成。'
      },
      quiz: {
        question: '以下哪个文件记录了项目的依赖清单？',
        options: ['index.html', 'package.json', '.gitignore', 'README.md'],
        answer: 1,
        explanation: 'package.json 是项目的"身份证"，里面记录了项目名称、依赖列表、启动脚本等关键信息。'
      }
    }
  ]
};

// 第4组：数据与安全
const GROUP4 = {
  name: '数据与安全', cards: [
    {
      id: 'database', name: '数据库/关系数据库', en: 'Database / Relational Database',
      tutorial: {
        brief: '专门存储和管理大量结构化数据的软件，用"表"来组织数据。',
        analogy: '就像一个超级 Excel——有表格、行列，但能存百万级数据，支持多人同时读写。',
        usage: '用户信息、商品数据、订单记录——这些数据都存在数据库里，网站关了数据也不会丢。',
        code: '-- 创建用户表\nCREATE TABLE users (\n  id INT PRIMARY KEY,\n  name VARCHAR(100),\n  email VARCHAR(100),\n  created_at TIMESTAMP\n);',
        patterns: '后端程序 → 连接数据库 → 执行 SQL → 返回数据 → 发给前端展示。',
        confusion: '"关系型"指的是表与表之间可以建立关联（外键），不是指"人际关系"。常见产品：MySQL、PostgreSQL。'
      },
      quiz: {
        question: '关系数据库中的"关系"指的是什么？',
        options: ['程序员之间的人际关系', '表与表之间通过外键建立的数据关联', '数据库和服务器的网络连接', '前端与后端的 API 关系'],
        answer: 1,
        explanation: '关系数据库的"关系"指表之间的关联，比如"订单表"通过用户ID关联"用户表"。'
      }
    },
    {
      id: 'sql', name: 'SQL', en: 'Structured Query Language',
      tutorial: {
        brief: '操作数据库的专用语言——增删改查数据都用它。',
        analogy: '就像对数据库说的"命令语"——你用 SQL 告诉数据库要查什么、存什么、改什么。',
        usage: '查询所有 VIP 用户、插入一条新订单、修改商品价格、删除过期数据。',
        code: '-- 查询（最常用）\nSELECT name, email FROM users WHERE age > 18;\n\n-- 插入\nINSERT INTO users (name, email) VALUES ("小明", "xm@qq.com");\n\n-- 更新\nUPDATE products SET price = 99 WHERE id = 1;\n\n-- 删除\nDELETE FROM orders WHERE status = "cancelled";',
        patterns: 'CRUD 四大操作：Create(INSERT) / Read(SELECT) / Update(UPDATE) / Delete(DELETE)。',
        confusion: 'SQL 是语言，MySQL/PostgreSQL 是数据库产品——就像"英语"和"英国/美国"的关系。'
      },
      quiz: {
        question: 'SQL 中查询数据用哪个关键字？',
        options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'],
        answer: 2,
        explanation: 'SELECT 用于查询，是 SQL 中最常用的操作。记住 CRUD：增(INSERT)查(SELECT)改(UPDATE)删(DELETE)。'
      }
    },
    {
      id: 'hash', name: 'Hash', en: 'Hash',
      tutorial: {
        brief: '把任意数据转换成固定长度的"指纹"，不可逆转。',
        analogy: '就像把一本书压缩成一个唯一指纹编号——不同的书编号不同，但无法从编号还原出书的内容。',
        usage: '存储用户密码时不存明文，而是存 Hash 值。即使数据库泄露，也无法还原出原始密码。',
        code: '// 注册时：把密码 Hash 后存储\nconst hashed = await bcrypt.hash("myPassword123", 10);\n// 结果: "$2b$10$X7z..." 无法反推出原密码\n\n// 登录时：比较 Hash 值\nconst match = await bcrypt.compare("myPassword123", hashed);\n// true → 密码正确',
        patterns: 'bcrypt/argon2 用于密码哈希；SHA-256 用于数据校验；Git 用 Hash 标识每个 commit。',
        confusion: 'Hash ≠ 加密！加密可以解密还原，Hash 不行。Hash 是单向的"指纹"，不可逆。'
      },
      quiz: {
        question: '为什么存用户密码要用 Hash 而不是明文？',
        options: ['Hash 后占用空间更小', 'Hash 不可逆，数据库泄露也无法还原密码', 'Hash 后更容易记忆', '浏览器只能发送 Hash 格式'],
        answer: 1,
        explanation: 'Hash 的核心特性是不可逆。即使黑客拿到了数据库，也无法从 Hash 值反推出原始密码。'
      }
    },
    {
      id: 'cookie', name: 'Cookie/Session', en: 'Cookie / Session',
      tutorial: {
        brief: '让网站"记住你是谁"的两种机制。',
        analogy: 'Cookie 像商场给你的会员卡（存在你手上）；Session 像商场后台的会员档案（存在服务器上）。',
        usage: '登录后不需要每个页面重新输密码——靠 Cookie/Session 维持登录状态。',
        code: '// 服务端设置 Cookie\nres.cookie("sessionId", "abc123", {\n  httpOnly: true,  // JS 无法读取，更安全\n  maxAge: 86400000 // 1天后过期\n});\n\n// 浏览器后续每次请求都会自动带上这个 Cookie',
        patterns: '传统方案：Session + Cookie 配合使用；现代方案：JWT Token（也常存在 Cookie 里）。',
        confusion: 'Cookie 存在浏览器端（最大4KB），Session 存在服务器端。它们经常配合使用但不是一回事。'
      },
      quiz: {
        question: 'Cookie 和 Session 的关键区别是？',
        options: ['Cookie 比 Session 更安全', 'Cookie 存在浏览器端，Session 存在服务器端', 'Session 只能存数字', '它们是完全相同的东西'],
        answer: 1,
        explanation: 'Cookie 是浏览器端的小数据块，Session 是服务器端的会话信息。通常 Cookie 中存 Session ID 来关联两者。'
      }
    }
  ]
};

// 第5组：Next.js 框架
const GROUP5 = {
  name: 'Next.js 框架', cards: [
    {
      id: 'nextjs', name: 'Next.js', en: 'Next.js',
      tutorial: {
        brief: '基于 React 的全栈 Web 框架，帮你快速构建现代网站。',
        analogy: '如果 React 是"发动机"，Next.js 就是"整辆车"——路由、渲染、API 都帮你装好了。',
        usage: '用 Next.js 可以一个项目搞定：网站页面 + 后端API + 数据库连接，不用分开建项目。',
        code: '# 一条命令创建 Next.js 项目\nnpx create-next-app@latest my-shop\n\n# 项目自动包含：\n# - 页面路由系统\n# - 服务端渲染\n# - API 接口支持\n# - 开发服务器',
        patterns: 'Next.js + Vercel（一键部署）+ Tailwind CSS（样式）是当下最流行的技术栈。',
        confusion: 'Next.js ≠ React。React 是 UI 库（只管界面），Next.js 是基于 React 的全栈框架（管更多事）。'
      },
      quiz: {
        question: 'Next.js 和 React 的关系是？',
        options: ['它们完全无关', 'Next.js 是基于 React 的全栈框架', 'React 是 Next.js 的插件', 'Next.js 已完全替代 React'],
        answer: 1,
        explanation: 'Next.js 建立在 React 之上，在 React 的基础上增加了路由、SSR、API Routes 等全栈能力。'
      }
    },
    {
      id: 'route', name: 'Route/API Route', en: 'Route / API Route',
      tutorial: {
        brief: 'Route 是 URL 与页面的映射；API Route 是 URL 与后端接口的映射。',
        analogy: '像大楼的楼层指引——/about 去"关于我们"，/products 去"商品展示"，/api/data 去"数据仓库"。',
        usage: '在 Next.js 中创建文件就自动生成路由，不需要手动配置。',
        code: '// 文件路径 → URL 路由（自动映射）\npages/index.js        → /\npages/about.js        → /about\npages/products/[id].js → /products/1, /products/2...\npages/api/users.js    → /api/users（后端API）',
        patterns: '页面路由（pages/xxx.js）+ API路由（pages/api/xxx.js）+ 动态路由（[id].js）。',
        confusion: 'Route 不是一个文件或组件，而是"URL路径 → 内容"的映射关系。文件系统路由是 Next.js 的特色。'
      },
      quiz: {
        question: '在 Next.js 中创建 pages/api/users.js 会得到什么？',
        options: ['一个用户页面', '一个 /api/users 的后端接口', '一个数据库表', '一个 React 组件'],
        answer: 1,
        explanation: 'pages/api/ 下的文件会成为后端 API 接口，不是页面。访问 /api/users 会执行该文件的后端逻辑。'
      }
    },
    {
      id: 'layout', name: 'Layout', en: 'Layout',
      tutorial: {
        brief: '多个页面共享的布局模板——导航栏、侧边栏、页脚等公共部分。',
        analogy: '就像书的装帧——封面样式、页眉页脚每一页都一样，只有正文内容在变。',
        usage: '网站的顶部导航和底部版权信息在每个页面都一样——这就是 Layout 的作用。',
        code: '// layout.js —— 所有页面共用的外壳\nexport default function Layout({ children }) {\n  return (\n    <>\n      <nav>顶部导航栏</nav>\n      <main>{children}</main>  {/* 页面内容 */}\n      <footer>© 2024 My Site</footer>\n    </>\n  );\n}',
        patterns: '根 Layout（全站共用）+ 嵌套 Layout（某些页面组专用，如后台管理页面有侧边栏）。',
        confusion: 'Layout 是持久化的——切换页面时 Layout 不重新渲染，只有中间的 {children} 内容在变。'
      },
      quiz: {
        question: 'Layout 的核心作用是？',
        options: ['存储数据库连接信息', '提供多个页面共享的统一布局结构', '处理用户登录验证', '管理项目的依赖包'],
        answer: 1,
        explanation: 'Layout 把导航栏、页脚等公共部分抽出来，所有页面共用，避免每个页面都重复写一遍。'
      }
    },
    {
      id: 'component', name: '组件/Component', en: 'Component',
      tutorial: {
        brief: '可复用的 UI 积木块——按钮、卡片、表单都可以是一个组件。',
        analogy: '就像乐高积木——每块积木独立完整，可以自由组合拼出各种造型。',
        usage: '写一个 ProductCard 组件，在商品列表中复用 100 次——改一处代码，100 个卡片全更新。',
        code: '// 一个商品卡片组件\nfunction ProductCard({ name, price, image }) {\n  return (\n    <div className="card">\n      <img src={image} />\n      <h3>{name}</h3>\n      <p>¥{price}</p>\n      <button>加入购物车</button>\n    </div>\n  );\n}\n\n// 复用：\n<ProductCard name="iPhone" price={9999} />\n<ProductCard name="iPad" price={5999} />',
        patterns: '组件通过 props 接收数据（父传子），是 React/Vue 最核心的概念。',
        confusion: '组件 ≠ 页面。一个页面由多个组件组成。组件强调"复用"和"封装"。'
      },
      quiz: {
        question: '关于 React 组件，以下说法正确的是？',
        options: ['一个页面只能有一个组件', '组件不能复用', '组件是可复用的UI单元，通过 props 接收数据', '组件只能显示文字'],
        answer: 2,
        explanation: '组件的核心价值就是复用和封装。通过 props 传入不同数据，同一个组件可以展示不同内容。'
      }
    },
    {
      id: 'ssr', name: 'SSR/CSR/ISR', en: 'SSR / CSR / ISR',
      tutorial: {
        brief: '三种网页渲染策略——页面内容在哪里、什么时候生成。',
        analogy: 'CSR = 自助餐（食材端上来你自己组装）；SSR = 点菜（厨房做好端上来）；ISR = 预制菜（提前做好，定期更新）。',
        usage: '博客首页用 ISR（快+SEO好），后台管理用 CSR（交互多），商品详情用 SSR（数据实时）。',
        code: '// CSR：浏览器端渲染（默认 React 行为）\nuseEffect(() => { fetchData() }, []);\n\n// SSR：服务端每次请求都渲染\nexport async function getServerSideProps() {\n  const data = await fetch("...");\n  return { props: { data } };\n}\n\n// ISR：静态生成 + 定时更新\nexport async function getStaticProps() {\n  return { props: { data }, revalidate: 60 }; // 60秒更新\n}',
        patterns: 'Next.js 支持在同一项目中混合使用 SSR/CSR/ISR/SSG，按页面需求选择。',
        confusion: 'SSR 不一定"更好"。SSR 利于 SEO 但服务器压力大；CSR 首次加载慢但交互流畅。按场景选择。'
      },
      quiz: {
        question: '以下哪种渲染方式的页面内容由浏览器端 JavaScript 生成？',
        options: ['SSR（服务端渲染）', 'CSR（客户端渲染）', 'ISR（增量静态再生成）', 'SSG（静态生成）'],
        answer: 1,
        explanation: 'CSR = Client-Side Rendering，页面的 HTML 先是空白，由浏览器中的 JavaScript 动态生成内容。'
      }
    }
  ]
};

// 第6组：运行时与网络
const GROUP6 = {
  name: '运行时与网络', cards: [
    {
      id: 'nodejs', name: 'NodeJS', en: 'Node.js',
      tutorial: {
        brief: '让 JavaScript 能在服务器上运行的运行时环境。',
        analogy: 'JS 原本只能在浏览器里跑（鱼只能在鱼缸里）；Node.js 让它能在服务器上跑（把鱼放进了大海）。',
        usage: '用 Node.js 写后端 API 服务、构建工具（Webpack/Vite）、命令行工具、桌面应用。',
        code: '// Node.js 创建 HTTP 服务器\nconst http = require("http");\n\nhttp.createServer((req, res) => {\n  res.writeHead(200);\n  res.end("Hello World!");\n}).listen(3000);\n\n// 访问 http://localhost:3000 就能看到结果',
        patterns: 'Node.js + Express（后端框架）+ npm（包管理）是经典后端技术栈。',
        confusion: 'Node.js 不是编程语言！它是运行环境。语言是 JavaScript，Node.js 让 JS 能运行在浏览器之外。'
      },
      quiz: {
        question: 'Node.js 的核心作用是什么？',
        options: ['一种新的编程语言', '让 JavaScript 能在服务器上运行', '一个前端 CSS 框架', '一个数据库管理系统'],
        answer: 1,
        explanation: 'Node.js 是 JavaScript 的运行时环境，基于 Chrome V8 引擎，让 JS 能做后端开发。'
      }
    }
  ]
};
