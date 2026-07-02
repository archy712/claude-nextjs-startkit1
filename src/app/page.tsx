import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CounterDemo } from "@/components/counter-demo"
import { SampleForm } from "@/components/sample-form"

export default function Home() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <Card>
        <CardHeader>
          <CardTitle>Next.js Starter Kit</CardTitle>
          <CardDescription>
            Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui ·
            lucide-react · Zustand · React Hook Form + Zod
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          이 페이지의 컴포넌트들을 참고해서 새로운 화면을 빠르게 만들어보세요.
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Zustand Counter</CardTitle>
          <CardDescription>
            전역 상태 관리 예시 (src/store/use-counter-store.ts)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CounterDemo />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sample Form</CardTitle>
          <CardDescription>
            React Hook Form + Zod + shadcn Form 예시
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SampleForm />
        </CardContent>
      </Card>
    </div>
  )
}
