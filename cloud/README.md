# 开启账号登录（Supabase，只需做一次）

1. 在 supabase.com 注册，新建一个项目（数据库密码让它自动生成，自己存好，应用用不到它）。
2. 打开左边的 **SQL Editor**，把 [setup.sql](setup.sql) 的全部内容粘贴进去，按 **Run**。结果里会显示一个 **设置码**，先记下来，不要公开。
3. 把项目地址（https://….supabase.co）和 **publishable key**（`sb_publishable_` 开头，可以公开）填进 `app/src/main/assets/www/config.js`。
   `sb_secret_` 或 `service_role` 开头的密钥能看到全部数据，绝不能放进来，也不要发给任何人。
4. 网站更新后打开应用，点“第一次使用：建家长账号”，输入设置码，自己定名字和密码。
5. 家长登录后，在“管理孩子的账号”里建账号、开通级别。

密码只以 bcrypt 哈希保存。连续输错 8 次，账号锁 10 分钟。忘了家长密码，可以在 SQL Editor 里重设：
`update qt_accounts set pw=extensions.crypt('新密码',extensions.gen_salt('bf',10)) where admin;`

级别限制由应用执行。网站和仓库里的学习内容本身是公开文件，懂技术的人仍能直接打开，所以这是家长管理功能，不是版权保护。
