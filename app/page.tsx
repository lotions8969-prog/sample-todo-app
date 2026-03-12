'use client'

import { useState } from 'react'

interface Todo {
  id: number
  text: string
  done: boolean
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'アプリを試してみる', done: false },
    { id: 2, text: 'タスクを追加する', done: false },
  ])
  const [input, setInput] = useState('')

  const addTodo = () => {
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const remaining = todos.filter(t => !t.done).length

  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '100vh', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>
        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
          {/* Header */}
          <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '32px 28px 24px' }}>
            <h1 style={{ margin: 0, color: 'white', fontSize: '28px', fontWeight: '700' }}>Todo リスト</h1>
            <p style={{ margin: '8px 0 0', color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
              残り {remaining} 件のタスク
            </p>
          </div>

          {/* Input */}
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTodo()}
              placeholder="新しいタスクを入力..."
              style={{
                flex: 1, padding: '10px 14px', border: '2px solid #e8e8e8', borderRadius: '8px',
                fontSize: '15px', outline: 'none', transition: 'border-color 0.2s',
              }}
              onFocus={e => (e.target.style.borderColor = '#667eea')}
              onBlur={e => (e.target.style.borderColor = '#e8e8e8')}
            />
            <button
              onClick={addTodo}
              style={{
                padding: '10px 20px', background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px',
                fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              追加
            </button>
          </div>

          {/* Todo List */}
          <ul style={{ margin: 0, padding: '12px 0', listStyle: 'none', minHeight: '80px' }}>
            {todos.length === 0 && (
              <li style={{ textAlign: 'center', color: '#aaa', padding: '32px', fontSize: '14px' }}>
                タスクがありません
              </li>
            )}
            {todos.map(todo => (
              <li key={todo.id} style={{
                display: 'flex', alignItems: 'center', padding: '12px 24px', gap: '12px',
                borderBottom: '1px solid #f8f8f8', transition: 'background 0.15s',
              }}
                onMouseEnter={e => (e.currentTarget.style.background = '#fafafa')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#667eea' }}
                />
                <span style={{
                  flex: 1, fontSize: '15px', color: todo.done ? '#bbb' : '#333',
                  textDecoration: todo.done ? 'line-through' : 'none', transition: 'all 0.2s',
                }}>
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#ccc', fontSize: '18px', lineHeight: 1, padding: '2px 4px',
                    borderRadius: '4px', transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#ff4d4f')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#ccc')}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>

          {/* Footer */}
          {todos.some(t => t.done) && (
            <div style={{ padding: '12px 24px', borderTop: '1px solid #f0f0f0', textAlign: 'right' }}>
              <button
                onClick={() => setTodos(todos.filter(t => !t.done))}
                style={{
                  background: 'none', border: 'none', color: '#999', fontSize: '13px',
                  cursor: 'pointer', textDecoration: 'underline',
                }}
              >
                完了済みを削除
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
