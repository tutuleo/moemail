import localFont from 'next/font/local'

// 仅用于「YanMail」字标的像素字体子集（只剩这几个字母，约 1KB）
// 正文字体改用系统字体栈，避免首屏下载 7MB 字体
export const brandFont = localFont({
  src: '../public/fonts/yanmail-brand.ttf',
  variable: '--font-brand',
  display: 'swap',
  preload: true,
})
