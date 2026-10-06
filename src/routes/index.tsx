import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="p-8">
<h1 className="text-4xl md:text-5xl font-extrabold text-[#003A62] font-sans text-center mb-2 mt-8">
  Welcome to QC Baked Goods
</h1>
<h2 className="text-2xl md:text-3xl font-semibold text-[#E71939] font-sans text-center border-b-2 border-[#C3D2E1] pb-4 mb-8">
  Financial Statements
</h2>

    </div>
  )
}
