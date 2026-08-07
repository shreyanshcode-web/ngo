import { cookies } from 'next/headers'
import { createClient } from '@/utils/supabase/server'

type Todo = {
  id: string
  name: string
}

export default async function TodosPage() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const { data: todos, error } = await supabase
    .from('todos')
    .select('id, name')
    .order('id')

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Todos</h1>
      {error ? (
        <p className="mt-6 text-red-600">
          Unable to load todos. Confirm the table exists and the current user has read access.
        </p>
      ) : todos?.length ? (
        <ul className="mt-6 list-disc space-y-2 pl-6">
          {todos.map((todo: Todo) => (
            <li key={todo.id}>{todo.name}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-muted-foreground">No todos yet.</p>
      )}
    </main>
  )
}
