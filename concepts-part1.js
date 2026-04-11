// 第1组：开发角色
const GROUP1 = {
  name: '开发角色', cards: [
    {
      id: 'frontend', name: '前端/客户端', en: 'Frontend / Client-side',
      tutorial: {
        brief: '用户能看到和操作的界面部分，运行在浏览器中。',
        analogy: '就像餐厅的前厅——装修风格、菜单、服务员，顾客直接接触的一切。',
        usage: '你打开淘宝看到的商品图片、搜索框、"加入购物车"按钮，全是前端的成果。',
        code: '<!-- HTML 结构 -->\n<button class="btn">加入购物车</button>\n\n/* CSS 样式 */\n.btn { background: #ff5000; color: white; }\n\n// JS 交互\nbtn.addEventListener("click", addToCart)',
        patterns: '常与 React / Vue / Next.js 框架搭配，通过 API 与后端通信。',
        confusion: '「前端」和「客户端」基本同义，但"客户端"范围更广（也包括手机App）。'
      },
      quiz: {
        question: '以下哪个是"前端"的工作？',
        options: ['设计数据库表结构', '编写用户看到的页面和交互效果', '配置服务器防火墙', '编写订单处理逻辑'],
        answer: 1,
        explanation: '前端负责用户能看到和操作的界面，包括页面布局、样式和交互效果。'
      }
    },
    {
      id: 'backend', name: '后端/服务端', en: 'Backend / Server-side',
      tutorial: {
        brief: '在服务器上运行的、用户看不到的程序逻辑。',
        analogy: '就像餐厅的后厨——厨师做菜、仓库管食材，顾客看不到但离不开。',
        usage: '你在淘宝下单时，后端会：验证库存 → 扣款 → 生成订单 → 通知仓库发货。',
        code: '// Node.js 后端接口示例\napp.post("/api/order", (req, res) => {\n  const order = createOrder(req.body);\n  db.save(order);\n  res.json({ success: true });\n});',
        patterns: '常用 Node.js / Java / Python 编写，连接数据库，提供 API 给前端调用。',
        confusion: '后端 ≠ 数据库。后端是程序逻辑，数据库是数据存储，后端"使用"数据库。'
      },
      quiz: {
        question: '后端开发者通常不需要关心的是？',
        options: ['数据库设计', 'API 接口设计', '按钮的颜色和圆角大小', '用户身份验证逻辑'],
        answer: 2,
        explanation: '按钮样式是前端的工作。后端关注的是数据处理、业务逻辑和API设计。'
      }
    },
    {
      id: 'fullstack', name: '全栈', en: 'Full Stack',
      tutorial: {
        brief: '同时掌握前端和后端技术，能独立完成完整Web应用的开发方式。',
        analogy: '就像一个既能做前厅服务又能进后厨炒菜的全能员工。',
        usage: '用 Next.js 就是典型的全栈开发——同一个项目里写页面（前端）和 API（后端）。',
        code: '// Next.js 全栈项目结构\npages/index.js      → 前端页面\npages/api/users.js  → 后端API接口\n// 一个项目，前后端都搞定',
        patterns: 'Next.js 是目前最流行的全栈框架，让前端开发者也能轻松写后端。',
        confusion: '全栈不是说什么都精通，而是前后端都能做，能独立交付完整功能。'
      },
      quiz: {
        question: '全栈开发者的特点是什么？',
        options: ['只写前端代码', '只写后端代码', '能同时处理前端和后端开发', '只负责数据库管理'],
        answer: 2,
        explanation: '全栈 = 前端 + 后端都能做，可以独立完成一个完整的Web应用。'
      }
    },
    {
      id: 'api', name: 'API/API Key', en: 'API / API Key',
      tutorial: {
        brief: 'API 是程序之间沟通的接口；API Key 是使用接口的"通行证"。',
        analogy: 'API 像餐厅的点餐窗口（你说要什么，厨房做好给你）；API Key 像会员卡（证明你有资格点餐）。',
        usage: '调用天气API获取天气数据、调用 OpenAI API 让 AI 生成文字，都需要 API Key。',
        code: '// 调用天气 API\nconst res = await fetch(\n  "https://api.weather.com/data?key=YOUR_API_KEY"\n);\nconst weather = await res.json();\n// API Key 不能写死在前端代码里！',
        patterns: 'API Key 通常存放在 .env 文件中，通过环境变量读取，绝不提交到 Git。',
        confusion: 'API ≠ URL。URL是地址，API是一整套通信规则。API Key ≠ 密码，它是程序级别的身份标识。'
      },
      quiz: {
        question: 'API Key 的作用是什么？',
        options: ['美化网页样式', '标识和授权 API 调用者的身份', '加速网页加载', '创建数据库表'],
        answer: 1,
        explanation: 'API Key 是一串密钥字符串，用来告诉服务器"我是谁，我有权限调用这个接口"。'
      }
    }
  ]
};

// 第2组：开发工具
const GROUP2 = {
  name: '开发工具', cards: [
    {
      id: 'scm', name: '源代码管理', en: 'Source Code Management',
      tutorial: {
        brief: '追踪和管理代码变化历史的系统，最常用的工具是 Git。',
        analogy: '就像写论文时的"修订历史"——谁改了什么、什么时候改的、能回退到任何版本。',
        usage: '团队开发时，每个人在自己的分支上写代码，完成后合并到主分支。',
        code: '# Git 基本操作\ngit add .                  # 暂存修改\ngit commit -m "添加购物车"  # 提交到本地仓库\ngit push origin main       # 推送到远程仓库',
        patterns: 'Git + GitHub 是最常用的组合。Git 是本地工具，GitHub 是在线托管平台。',
        confusion: 'Git ≠ GitHub。Git 是版本控制工具，GitHub 是代码托管平台，就像视频 ≠ B站。'
      },
      quiz: {
        question: 'Git 和 GitHub 的关系是？',
        options: ['完全相同的东西', 'Git 是工具，GitHub 是托管平台', 'GitHub 是 Git 的升级版', 'Git 只能在 GitHub 上使用'],
        answer: 1,
        explanation: 'Git 是本地版本控制工具，GitHub 是在线代码托管平台，它们配合使用但不是一回事。'
      }
    },
    {
      id: 'diff', name: 'Diff', en: 'Diff',
      tutorial: {
        brief: '显示两个版本之间具体有什么不同——删了什么、加了什么。',
        analogy: '就像用红笔标出论文修改了哪些地方——删除的标红，新增的标绿。',
        usage: '代码审查(Code Review)时，看 Diff 来了解同事改了什么代码。',
        code: '# 查看当前修改\ngit diff\n\n# 输出示例：\n- const price = 100;    // 红色：删掉的旧代码\n+ const price = 99.9;   // 绿色：新增的代码',
        patterns: '在 GitHub PR 页面查看 Diff；在 VS Code 中查看文件修改对比。',
        confusion: 'Diff 不是修改代码的操作，而是"查看"修改内容的操作——它只展示差异，不做改动。'
      },
      quiz: {
        question: '在 Diff 中，绿色的 "+" 开头的行表示什么？',
        options: ['被删除的代码', '新增加的代码', '没有变化的代码', '有 Bug 的代码'],
        answer: 1,
        explanation: 'Diff 中红色 "-" 表示删除，绿色 "+" 表示新增，这是通用的 Diff 颜色约定。'
      }
    },
    {
      id: 'vcs', name: '版本控制', en: 'Version Control',
      tutorial: {
        brief: '记录文件的每次修改，可以随时回到历史版本。',
        analogy: '就像游戏的存档功能——随时存档、随时读档，回到过去任何一个节点。',
        usage: '发现新代码有 Bug？一条命令回退到之前正常的版本，不用慌。',
        code: '# 查看历史版本\ngit log --oneline\n# a1b2c3d 添加购物车功能\n# e4f5g6h 修复登录Bug\n\n# 回到某个历史版本\ngit checkout e4f5g6h',
        patterns: '版本控制 + 分支策略（main/develop/feature）是团队协作的基础。',
        confusion: '版本控制是概念（方法论），Git 是实现版本控制的具体工具——就像"交通工具"和"汽车"的关系。'
      },
      quiz: {
        question: '版本控制最核心的能力是什么？',
        options: ['让代码运行更快', '记录修改历史并可回退到任意版本', '自动修复代码Bug', '压缩代码文件大小'],
        answer: 1,
        explanation: '版本控制的核心价值是追踪每次修改，让你随时可以回到任何历史版本。'
      }
    },
    {
      id: 'ide', name: 'IDE', en: 'Integrated Development Environment',
      tutorial: {
        brief: '写代码用的"全能编辑器"，集成了编辑、调试、运行等功能。',
        analogy: '就像 Word 之于写文章——虽然用记事本也能写代码，但 IDE 有语法高亮、自动补全等实用功能。',
        usage: 'VS Code 是目前最流行的代码编辑器，免费、插件丰富、社区庞大。',
        code: '// VS Code 中的智能提示示例\n// 当你输入 document.get 时\n// IDE 会自动弹出补全建议：\n//   getElementById()\n//   getElementsByClassName()\n//   getElementsByTagName()',
        patterns: 'VS Code + 插件（ESLint检查代码 + Prettier格式化 + GitLens看历史）是标配。',
        confusion: '严格来说 VS Code 是"编辑器"而非传统 IDE，但它通过插件已具备 IDE 的全部能力。'
      },
      quiz: {
        question: '以下哪个是 IDE 提供的功能？',
        options: ['存储用户数据', '语法高亮和代码自动补全', '部署网站到服务器', '设计数据库结构'],
        answer: 1,
        explanation: 'IDE 的核心功能包括代码编辑、语法高亮、自动补全、调试等，帮你更高效地写代码。'
      }
    }
  ]
};

// 第3组：环境与配置
const GROUP3 = {
  name: '环境与配置', cards: [
    {
      id: 'variables', name: '变量/环境变量', en: 'Variables / Environment Variables',
      tutorial: {
        brief: '变量是存数据的容器；环境变量是存在操作系统层面的配置信息。',
        analogy: '变量像贴了标签的盒子（盒子里放数据）；环境变量像公司公告板上的信息（所有程序都能读取）。',
        usage: '开发时连测试数据库，上线时连正式数据库——只需改环境变量，代码不用动。',
        code: '// 普通变量\nconst price = 99;\n\n// 读取环境变量\nconst apiKey = process.env.API_KEY;\nconst dbUrl = process.env.DATABASE_URL;',
        patterns: '环境变量 + .env 文件是管理配置的标准做法，几乎所有项目都在用。',
        confusion: '普通变量写在代码里人人可见；环境变量写在配置文件中，更安全，且可以按环境切换。'
      },
      quiz: {
        question: '环境变量和普通变量最大的区别是？',
        options: ['环境变量运算更快', '环境变量定义在代码外部，可按环境切换值', '环境变量只能存数字', '环境变量只有后端能用'],
        answer: 1,
        explanation: '环境变量定义在代码外部（如 .env 文件），不同环境可以有不同的值，而且不会暴露在代码中。'
      }
    },
    {
      id: 'dotenv', name: '.env / .env.local', en: '.env / .env.local',
      tutorial: {
        brief: '存放环境变量的配置文件，绝对不能上传到代码仓库。',
        analogy: '就像你的私人密码本——自己用，绝对不能借给别人看，更不能发到网上。',
        usage: '把 API 密钥、数据库密码等敏感信息放在 .env 里，在 .gitignore 中排除它。',
        code: '# .env 文件内容（键=值 格式）\nAPI_KEY=sk-abc123xyz\nDATABASE_URL=postgres://localhost:5432/mydb\n\n# .env.local（本地覆盖，优先级更高）\nAPI_KEY=sk-my-local-key',
        patterns: '.env（共用）→ .env.local（本地覆盖）→ .env.production（生产环境专用）。',
        confusion: '.env 绝不能提交到 Git！否则密钥泄露。必须在 .gitignore 中添加 .env*。'
      },
      quiz: {
        question: '.env 文件应该怎么处理？',
        options: ['提交到 Git 方便团队共享', '添加到 .gitignore，不提交到代码仓库', '发布到 npm 让所有人都能用', '放在 public 文件夹让用户也能看到'],
        answer: 1,
        explanation: '.env 包含敏感信息（密钥、密码），必须加入 .gitignore 防止泄露。团队共享用 .env.example。'
      }
    },
    {
      id: 'npm', name: 'npm/pnpm', en: 'npm / pnpm',
      tutorial: {
        brief: 'JavaScript 的包管理工具，一条命令安装别人写好的代码库。',
        analogy: '就像手机的"应用商店"——搜索、一键安装、自动更新别人开发好的功能模块。',
        usage: '想用 React？运行 npm install react。想发 HTTP 请求？运行 npm install axios。',
        code: '# 安装单个包\nnpm install axios\n\n# 根据 package.json 安装所有依赖\nnpm install\n\n# pnpm 更快更省空间\npnpm add axios',
        patterns: 'package.json（依赖清单）→ npm install（安装）→ node_modules（存放下载的包）。',
        confusion: 'npm 是包管理器（工具），npmjs.com 是包的仓库（网站）。pnpm 和 npm 功能相同，pnpm 更快。'
      },
      quiz: {
        question: '运行 npm install 会发生什么？',
        options: ['删除所有代码文件', '根据 package.json 下载所有依赖包到 node_modules', '启动网站服务器', '创建一个新项目'],
        answer: 1,
        explanation: 'npm install 读取 package.json 中的依赖列表，把所有需要的第三方包下载到 node_modules 文件夹。'
      }
    }
  ]
};
