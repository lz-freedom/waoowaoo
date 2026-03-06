import type { ReactNode } from 'react'
import type { VoiceCreationRuntime } from './hooks/useVoiceCreation'
import { AppIcon } from '@/components/ui/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface VoiceCreationFormProps {
  runtime: VoiceCreationRuntime
  children: ReactNode
}

export default function VoiceCreationForm({ runtime, children }: VoiceCreationFormProps) {
  const {
    mode,
    voiceName,
    tHub,
    tvCreate,
    setVoiceName,
    handleClose,
    handleModeChange,
  } = runtime

  return (
    <div
      className="fixed left-1/2 top-1/2 z-[10000] w-full max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-border bg-card shadow-lg"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
        <div className="flex items-center gap-2">
          <AppIcon name="mic" className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">{tHub('addVoice')}</h2>
        </div>
        <Button onClick={handleClose} variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground">
          <AppIcon name="close" className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex border-b border-border">
        <div className="flex-1 px-5 py-2.5">
          <div className="rounded-lg border border-border bg-muted/45 p-1">
            <div className="grid grid-cols-2 gap-1">
              <Button
                type="button"
                onClick={() => handleModeChange('design')}
                variant={mode === 'design' ? 'secondary' : 'ghost'}
                className="h-8 justify-center"
              >
                {tvCreate('aiDesignMode')}
              </Button>
              <Button
                type="button"
                onClick={() => handleModeChange('upload')}
                variant={mode === 'upload' ? 'secondary' : 'ghost'}
                className="h-8 justify-center"
              >
                {tvCreate('uploadMode')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-h-[70vh] space-y-4 overflow-y-auto p-5">
        <div>
          <label className="mb-1 block text-sm font-medium text-foreground">{tHub('voiceName')}</label>
          <Input
            type="text"
            value={voiceName}
            onChange={(e) => setVoiceName(e.target.value)}
            placeholder={tHub('voiceNamePlaceholder')}
            controlSize="default"
          />
        </div>

        {children}
      </div>
    </div>
  )
}
