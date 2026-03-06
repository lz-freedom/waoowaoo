import TaskStatusInline from '@/components/task/TaskStatusInline'
import { AppIcon } from '@/components/ui/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { VoiceCreationRuntime } from './hooks/useVoiceCreation'

interface VoicePreviewSectionProps {
  runtime: VoiceCreationRuntime
}

export default function VoicePreviewSection({ runtime }: VoicePreviewSectionProps) {
  const {
    mode,
    voiceName,
    voicePrompt,
    previewText,
    isVoiceCreationSubmitting,
    isSaving,
    error,
    generatedVoices,
    selectedIndex,
    playingIndex,
    uploadFile,
    uploadPreviewUrl,
    isUploading,
    isDragging,
    fileInputRef,
    voiceCreationSubmittingState,
    uploadSubmittingState,
    tHub,
    tv,
    tvCreate,
    VOICE_PRESET_KEYS,
    setVoicePrompt,
    setPreviewText,
    setSelectedIndex,
    setUploadFile,
    setUploadPreviewUrl,
    handleGenerate,
    handlePlayVoice,
    handleSaveDesigned,
    handleFileSelect,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handlePlayUpload,
    handleSaveUploaded,
  } = runtime

  return (
    <>
      {mode === 'design' && (
        <>
          <div>
            <div className="mb-2 text-sm text-secondary">{tv('selectStyle')}</div>
            <div className="flex flex-wrap gap-1.5">
              {VOICE_PRESET_KEYS.map((presetKey, idx) => {
                const prompt = tv(`presetsPrompts.${presetKey}` as Parameters<typeof tv>[0])
                return (
                  <Button
                    key={idx}
                    type="button"
                    onClick={() => setVoicePrompt(prompt)}
                    variant={voicePrompt === prompt ? 'secondary' : 'ghost'}
                    size="compact"
                    className={`h-8 px-2.5 text-[13px] ${voicePrompt === prompt ? 'border-accent/40 text-accent' : ''}`}
                  >
                    {tv(`presets.${presetKey}` as Parameters<typeof tv>[0])}
                  </Button>
                )
              })}
            </div>
          </div>

          <div>
            <div className="mb-1 text-sm text-secondary">{tv('orCustomDescription')}</div>
            <Textarea
              value={voicePrompt}
              onChange={(e) => setVoicePrompt(e.target.value)}
              placeholder={tv('describePlaceholder')}
              className="min-h-[86px] resize-none"
              rows={2}
            />
          </div>

          <details className="text-sm">
            <summary className="cursor-pointer text-secondary hover:text-foreground">
              {tv('editPreviewText')}
            </summary>
            <Input
              type="text"
              value={previewText}
              onChange={(e) => setPreviewText(e.target.value)}
              placeholder={tv('defaultPreviewText')}
              className="mt-2 w-full"
            />
          </details>

          {generatedVoices.length === 0 && !isVoiceCreationSubmitting && (
            <Button
              type="button"
              onClick={handleGenerate}
              disabled={!voicePrompt.trim()}
              className="w-full"
            >
              <AppIcon name="sparklesAlt" className="h-4 w-4" />
              {tv('generate3Schemes')}
            </Button>
          )}

          {isVoiceCreationSubmitting && (
            <div className="py-6">
              <TaskStatusInline
                state={voiceCreationSubmittingState}
                className="justify-center text-muted-foreground [&>span]:text-muted-foreground"
              />
            </div>
          )}

          {generatedVoices.length > 0 && (
            <div className="space-y-3">
              <div className="text-sm text-secondary">{tv('selectScheme')}</div>
              <div className="grid grid-cols-3 gap-2">
                {generatedVoices.map((voice, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedIndex(idx)}
                    className={`relative cursor-pointer rounded-lg border-2 p-3 text-center transition-all ${selectedIndex === idx
                      ? 'border-accent/45 bg-accent/[0.1]'
                      : 'border-border hover:border-primary/40'
                      }`}
                  >
                    <div className="text-sm font-medium text-foreground mb-2">{tv('schemeN', { n: idx + 1 })}</div>
                    <Button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handlePlayVoice(idx)
                      }}
                      variant={playingIndex === idx ? 'secondary' : 'outline'}
                      size="icon"
                      className={`mx-auto h-10 w-10 rounded-full ${playingIndex === idx ? 'animate-pulse border-accent/45 text-accent' : 'text-secondary'}`}
                    >
                      {playingIndex === idx ? (
                        <AppIcon name="pause" className="w-4 h-4" />
                      ) : (
                        <AppIcon name="play" className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isVoiceCreationSubmitting}
                  variant="outline"
                  className="flex-1"
                >
                  <AppIcon name="refresh" className="h-4 w-4" />
                  {tv('regenerate')}
                </Button>
                <Button
                  type="button"
                  onClick={handleSaveDesigned}
                  disabled={selectedIndex === null || isSaving || !voiceName.trim()}
                  variant="secondary"
                  className="flex-1 border-accent/35 text-accent"
                >
                  <AppIcon name="plus" className="h-4 w-4" />
                  {isSaving ? tHub('modal.adding') : tHub('save')}
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {mode === 'upload' && (
        <>
          {!uploadFile ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${isDragging
                ? 'border-accent/45 bg-accent/[0.1]'
                : 'border-border hover:border-accent/40 hover:bg-muted'
                }`}
            >
              <div className="mb-2 text-sm text-secondary">{tvCreate('dropOrClick')}</div>
              <div className="text-xs text-secondary">{tvCreate('supportedFormats')}</div>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileSelect(file)
                }}
                className="hidden"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-sm font-medium text-foreground truncate">{uploadFile.name}</div>
              <Button
                type="button"
                onClick={() => {
                  setUploadFile(null)
                  if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl)
                  setUploadPreviewUrl(null)
                }}
                variant="ghost"
                size="icon"
                className="mt-2 h-7 w-7"
              >
                <AppIcon name="close" className="h-4 w-4" />
              </Button>
              {uploadPreviewUrl && (
                <Button
                  type="button"
                  onClick={handlePlayUpload}
                  variant="outline"
                  className="mt-2 w-full"
                >
                  <AppIcon name="play" className="h-4 w-4" />
                  {tvCreate('previewAudio')}
                </Button>
              )}
            </div>
          )}

          {uploadFile && (
            <Button
              type="button"
              onClick={handleSaveUploaded}
              disabled={isUploading || !voiceName.trim()}
              variant="secondary"
              className="w-full border-accent/35 text-accent"
            >
              {isUploading ? (
                <TaskStatusInline
                  state={uploadSubmittingState}
                  className="text-accent [&>span]:text-accent [&_svg]:text-accent"
                />
              ) : (
                <>
                  <AppIcon name="plus" className="h-4 w-4" />
                  {tHub('save')}
                </>
              )}
            </Button>
          )}
        </>
      )}

      {error && (
        <div className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
          {error}
        </div>
      )}
    </>
  )
}
