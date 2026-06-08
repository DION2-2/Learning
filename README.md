# 首尔小馆 Next.js 主页

这是一个使用 Next.js App Router 和 TypeScript 构建的韩餐餐厅落地页。

## 技术栈

- Next.js 15
- React 19
- TypeScript
- App Router
- 全局 CSS
- Next Image

## 项目结构

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  home/
    BookingSection.tsx
    HeroSection.tsx
    MenuSection.tsx
    QuickInfoSection.tsx
    SiteNav.tsx
    StorySection.tsx
    content.ts
public/
  gyeongbokgung.svg
```

## 运行

```powershell
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

如果 PowerShell 阻止 `npm.ps1`，可以改用：

```powershell
npm.cmd run dev
```

## 常用命令

```powershell
npm run dev
npm run build
npm run lint
npm run start
```

## 开发约定

- 首页区块组件放在 `components/home/`
- 文案和静态数据集中在 `components/home/content.ts`
- 修改远程图片来源时，同步更新 `next.config.js`
- 提交前至少运行一次 `npm run lint` 和 `npm run build`
