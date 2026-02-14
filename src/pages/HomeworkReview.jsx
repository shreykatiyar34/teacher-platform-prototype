import { useEffect, useMemo, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useHomeworkFlow } from '../homework/HomeworkFlowContext.jsx'
import { IconArrowLeft, IconInfo, IconMoon, IconPlus, IconX } from '../components/Icons.jsx'

export default function HomeworkReview() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const { uploadedFiles, addFiles, removeFile } = useHomeworkFlow()

  const items = useMemo(
    () =>
      uploadedFiles.map((f) => ({
        key: `${f.name}-${f.size}-${f.lastModified}`,
        name: f.name,
        url: URL.createObjectURL(f),
      })),
    [uploadedFiles],
  )

  useEffect(() => {
    return () => {
      for (const it of items) URL.revokeObjectURL(it.url)
    }
  }, [items])

  return (
    <div className="hw3Page">
      <header className="hw3Top">
        <div className="hw3TopLeft">
          <Link className="hw3BackBtn" to="/homework/upload" aria-label="Back">
            <IconArrowLeft />
          </Link>
          <div>
            <div className="hw3Title">Review Images</div>
            <div className="hw3StepCount">Step 3 of 6</div>
          </div>
        </div>

        <div className="hw3TopRight">
          <div className="hw3MiniProgress" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`hw3ProgBar ${i < 3 ? 'isOn' : ''}`} />
            ))}
          </div>
          <button className="hw3MoonBtn" type="button" aria-label="Theme">
            <IconMoon />
          </button>
        </div>
      </header>

      <div className="hw3Body">
        <div className="hw3SectionTitle">Check your uploads</div>
        <div className="hw3SectionSub">
          Make sure all questions are clearly visible for the best extraction results.
        </div>

        <div className="hw3Grid">
          {items.map((it) => (
            <div key={it.key} className="hw3ImgCard">
              <img className="hw3Img" src={it.url} alt={it.name} />
              <button
                className="hw3Remove"
                type="button"
                aria-label={`Remove ${it.name}`}
                onClick={() => removeFile(it.key)}
              >
                <IconX />
              </button>
            </div>
          ))}

          <button
            className="hw3AddMore"
            type="button"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="hw3AddPlus" aria-hidden="true">
              <IconPlus />
            </div>
            <div className="hw3AddText">Add more</div>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="fileInput"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>

        <div className="hw3Tip">
          <span className="hw3TipIcon" aria-hidden="true">
            <IconInfo />
          </span>
          <div>
            <div className="hw3TipTitle">Pro Tip</div>
            <div className="hw3TipText">
              Click Extract Questions to let our AI identify and separate the homework questions automatically from your images.
            </div>
          </div>
        </div>
      </div>

      <footer className="hw3BottomBar">
        <button className="hw3ExtractBtn" type="button" onClick={() => navigate('/homework/select-questions')}>
          EXTRACT QUESTIONS
        </button>
      </footer>
    </div>
  )
}

