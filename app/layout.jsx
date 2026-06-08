import './globals.css';

export const metadata = {
  title: '首尔小馆 | 韩餐餐厅主页',
  description: '一个使用 Next.js App Router 构建的韩餐餐厅主页。',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
