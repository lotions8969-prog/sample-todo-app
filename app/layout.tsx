import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'シンプル Todo アプリ',
  description: 'シンプルなTodoアプリです',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', background: '#f0f4f8', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  )
}
