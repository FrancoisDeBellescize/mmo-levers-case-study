import './App.css'
import { MediaTree } from '@/components/MediaTree'

function App() {

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6">
      <div className="w-full max-w-3xl space-y-3">
        <MediaTree />
      </div>
    </div>
  )
}

export default App
