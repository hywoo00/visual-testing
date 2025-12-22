export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome to Visual Testing
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400">
          Next.js + Tailwind CSS + Cypress가 설정되었습니다.
        </p>
        <div className="mt-8 flex justify-center">
          <div className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors">
            테스트 버튼
          </div>
        </div>
      </div>
    </main>
  )
}

