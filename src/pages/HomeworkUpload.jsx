import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconInfo, IconMoon, IconUploadCloud } from '../components/Icons.jsx'
import { useHomeworkFlow } from '../homework/HomeworkFlowContext.jsx'

export default function HomeworkUpload() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const { uploadedFiles: files, addFiles } = useHomeworkFlow()

  const previews = useMemo(
    () =>
      files.map((f) => ({
        key: `${f.name}-${f.size}-${f.lastModified}`,
        name: f.name,
        url: URL.createObjectURL(f),
      })),
    [files],
  )

  useEffect(() => {
    return () => {
      for (const p of previews) URL.revokeObjectURL(p.url)
    }
  }, [previews])

  const addLocalFiles = (incoming) => {
    addFiles(incoming)
  }

  return (
    <div className="hw2Page">
      <header className="hw2Top">
        <div className="hw2Left">
          <Link className="hw2IconBtn" to="/homework" aria-label="Back">
            <IconArrowLeft />
          </Link>
          <div>
            <div className="hw2Title">Assign Homework</div>
            <div className="hw2Subtitle">Upload questions for AI extraction</div>
          </div>
        </div>

        <button className="hw2IconBtn" type="button" aria-label="Theme">
          <IconMoon />
        </button>
      </header>

      <div className="hw2Stepper">
        <div className="hw2Step isDone">
          <div className="hw2StepLine" />
          <div className="hw2StepLabel">DETAILS</div>
        </div>
        <div className="hw2Step isActive">
          <div className="hw2StepLine" />
          <div className="hw2StepLabel">UPLOAD</div>
        </div>
        <div className="hw2Step">
          <div className="hw2StepLine" />
          <div className="hw2StepLabel">REVIEW</div>
        </div>
        <div className="hw2Step">
          <div className="hw2StepLine" />
          <div className="hw2StepLabel">ASSIGN</div>
        </div>
      </div>

      <div className="hw2Body">
        <div className="hw2Card">
          <div className="hw2CardTitle">Upload Photos</div>
          <div className="hw2CardIntro">
            Upload photos of the questions you want to assign. Our AI will extract them automatically.
          </div>

          <div
            className={`dropzone ${isDragging ? 'isDragging' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click()
            }}
            onDragEnter={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsDragging(true)
            }}
            onDragOver={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsDragging(true)
            }}
            onDragLeave={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsDragging(false)
            }}
            onDrop={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsDragging(false)
              addLocalFiles(e.dataTransfer?.files)
            }}
          >
            <div className="dropIcon" aria-hidden="true">
              <IconUploadCloud />
            </div>
            <div className="dropTitle">Tap to upload</div>
            <div className="dropSubtitle">Take a photo or drag and drop images from your library</div>

            <button
              className="dropBtn"
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                fileInputRef.current?.click()
              }}
            >
              <span className="dropBtnCam" aria-hidden="true" />
              Upload Images
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="fileInput"
                onChange={(e) => addLocalFiles(e.target.files)}
            />
          </div>

          {previews.length > 0 ? (
            <div className="previewWrap">
              <div className="previewTitle">{previews.length} file(s) selected</div>
              <div className="previewGrid">
                {previews.slice(0, 8).map((p) => (
                  <div key={p.key} className="previewItem" title={p.name}>
                    <img className="previewImg" src={p.url} alt={p.name} />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="hw2Tip">
            <span className="hw2TipIcon" aria-hidden="true">
              <IconInfo />
            </span>
            <span>
              Tip: Make sure the text is clear and well-lit for better question extraction. You can upload multiple pages at once.
            </span>
          </div>
        </div>

        <div className="hw2Bottom">
          <button className="hw2Cancel" type="button">
            Cancel
          </button>
          <button
            className="hw2Continue"
            type="button"
            disabled={files.length === 0}
            onClick={() => navigate('/homework/review')}
          >
            Continue <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}

