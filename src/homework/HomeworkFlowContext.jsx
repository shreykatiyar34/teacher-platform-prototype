import { createContext, useContext, useMemo, useState } from 'react'

function uniqByKey(files) {
  const seen = new Set()
  const out = []
  for (const f of files) {
    const k = `${f.name}-${f.size}-${f.lastModified}`
    if (seen.has(k)) continue
    seen.add(k)
    out.push(f)
  }
  return out
}

const HomeworkFlowContext = createContext(null)

export function HomeworkFlowProvider({ children }) {
  const [uploadedFiles, setUploadedFiles] = useState([])

  const value = useMemo(() => {
    const addFiles = (incoming) => {
      const incomingArr = Array.from(incoming || [])
      if (incomingArr.length === 0) return
      setUploadedFiles((prev) => uniqByKey([...prev, ...incomingArr]))
    }

    const removeFile = (key) => {
      setUploadedFiles((prev) =>
        prev.filter((f) => `${f.name}-${f.size}-${f.lastModified}` !== key),
      )
    }

    const clear = () => setUploadedFiles([])

    return {
      uploadedFiles,
      addFiles,
      removeFile,
      clear,
    }
  }, [uploadedFiles])

  return <HomeworkFlowContext.Provider value={value}>{children}</HomeworkFlowContext.Provider>
}

export function useHomeworkFlow() {
  const ctx = useContext(HomeworkFlowContext)
  if (!ctx) throw new Error('useHomeworkFlow must be used within HomeworkFlowProvider')
  return ctx
}

