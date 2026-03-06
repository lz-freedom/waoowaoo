'use client'

import type { DragEvent, RefObject } from 'react'
import { useTranslations } from 'next-intl'
import { ART_STYLES } from '@/lib/constants'
import CharacterCreationPreview from './CharacterCreationPreview'
import { AppIcon } from '@/components/ui/icons'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type Mode = 'asset-hub' | 'project'

interface AvailableCharacter {
  id: string
  name: string
  appearances: unknown[]
}

interface CharacterCreationFormProps {
  mode: Mode
  createMode: 'reference' | 'description'
  setCreateMode: (mode: 'reference' | 'description') => void
  name: string
  setName: (value: string) => void
  description: string
  setDescription: (value: string) => void
  aiInstruction: string
  setAiInstruction: (value: string) => void
  artStyle: string
  setArtStyle: (value: string) => void
  referenceImagesBase64: string[]
  referenceSubMode: 'direct' | 'extract'
  setReferenceSubMode: (mode: 'direct' | 'extract') => void
  isSubAppearance: boolean
  setIsSubAppearance: (value: boolean) => void
  selectedCharacterId: string
  setSelectedCharacterId: (value: string) => void
  changeReason: string
  setChangeReason: (value: string) => void
  availableCharacters: AvailableCharacter[]
  fileInputRef: RefObject<HTMLInputElement | null>
  handleDrop: (event: DragEvent<HTMLDivElement>) => void
  handleFileSelect: (files: FileList) => void
  handleClearReference: (index?: number) => void
  handleExtractDescription: () => void
  handleCreateWithReference: () => void
  handleAiDesign: () => void
  handleSubmit: () => void
  isSubmitting: boolean
  isAiDesigning: boolean
  isExtracting: boolean
}

const SparklesIcon = ({ className }: { className?: string }) => (
  <AppIcon name="sparklesAlt" className={className} />
)

const PhotoIcon = ({ className }: { className?: string }) => (
  <AppIcon name="image" className={className} />
)

const NONE_CHARACTER_VALUE = '__none__'

export default function CharacterCreationForm({
  mode,
  createMode,
  setCreateMode,
  name,
  setName,
  description,
  setDescription,
  aiInstruction,
  setAiInstruction,
  artStyle,
  setArtStyle,
  referenceImagesBase64,
  referenceSubMode,
  setReferenceSubMode,
  isSubAppearance,
  setIsSubAppearance,
  selectedCharacterId,
  setSelectedCharacterId,
  changeReason,
  setChangeReason,
  availableCharacters,
  fileInputRef,
  handleDrop,
  handleFileSelect,
  handleClearReference,
  handleExtractDescription,
  handleCreateWithReference,
  handleAiDesign,
  handleSubmit,
  isSubmitting,
  isAiDesigning,
  isExtracting,
}: CharacterCreationFormProps) {
  const t = useTranslations('assetModal')

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-border bg-muted/40 p-1">
        <div className="grid grid-cols-2 gap-1">
          <Button
            type="button"
            onClick={() => setCreateMode('description')}
            variant={createMode === 'description' ? 'secondary' : 'ghost'}
            className="h-9 justify-center gap-2"
          >
            <SparklesIcon className="h-4 w-4" />
            <span>{t('character.modeDescription')}</span>
          </Button>
          <Button
            type="button"
            onClick={() => setCreateMode('reference')}
            variant={createMode === 'reference' ? 'secondary' : 'ghost'}
            className="h-9 justify-center gap-2"
          >
            <PhotoIcon className="h-4 w-4" />
            <span>{t('character.modeReference')}</span>
          </Button>
        </div>
      </div>

      {mode === 'project' && availableCharacters.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/35 p-3">
          <input
            type="checkbox"
            id="isSubAppearance"
            checked={isSubAppearance}
            onChange={(e) => setIsSubAppearance(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-border text-primary"
          />
          <label htmlFor="isSubAppearance" className="flex-1 cursor-pointer text-sm">
            <span className="font-medium text-foreground">{t('character.isSubAppearance')}</span>
            <p className="mt-0.5 text-xs text-secondary">{t('character.isSubAppearanceHint')}</p>
          </label>
        </div>
      )}

      {isSubAppearance && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            {t('character.selectMainCharacter')} <span className="text-destructive">*</span>
          </label>
          <Select
            value={selectedCharacterId || NONE_CHARACTER_VALUE}
            onValueChange={(value) => setSelectedCharacterId(value === NONE_CHARACTER_VALUE ? '' : value)}
          >
            <SelectTrigger controlSize="default">
              <SelectValue placeholder={t('character.selectCharacterPlaceholder')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={NONE_CHARACTER_VALUE}>{t('character.selectCharacterPlaceholder')}</SelectItem>
              {availableCharacters.map((char) => (
                <SelectItem key={char.id} value={char.id}>
                  {char.name} ({t('character.appearancesCount', { count: char.appearances.length })})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {isSubAppearance && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            {t('character.changeReason')} <span className="text-destructive">*</span>
          </label>
          <Input
            type="text"
            value={changeReason}
            onChange={(e) => setChangeReason(e.target.value)}
            placeholder={t('character.changeReasonPlaceholder')}
            controlSize="default"
          />
        </div>
      )}

      {!isSubAppearance && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            {t('character.name')} <span className="text-destructive">*</span>
          </label>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('character.namePlaceholder')}
            controlSize="default"
          />
        </div>
      )}

      {!isSubAppearance && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">{t('artStyle.title')}</label>
          <div className="grid grid-cols-2 gap-2">
            {ART_STYLES.map((style) => (
              <button
                key={style.value}
                type="button"
                onClick={() => setArtStyle(style.value)}
                className={`inline-flex h-9 items-center justify-start gap-2 rounded-sm border px-3 text-[13px] transition-colors ${artStyle === style.value
                  ? 'border-accent/45 bg-accent/[0.12] text-accent'
                  : 'border-border bg-card text-secondary hover:border-accent/35 hover:bg-accent/[0.06] hover:text-foreground'
                  }`}
              >
                <span>{style.preview}</span>
                <span>{style.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {createMode === 'reference' && (
        <div className="space-y-3 rounded-xl border border-border bg-muted/35 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <PhotoIcon className="h-4 w-4 text-accent" />
              <span>{t('character.uploadReference')}</span>
            </div>
            <span className="text-xs text-secondary">{t('character.pasteHint')}</span>
          </div>

          <div className="rounded-lg border border-border bg-card p-1">
            <div className="grid grid-cols-2 gap-1">
              <Button
                type="button"
                onClick={() => setReferenceSubMode('direct')}
                variant={referenceSubMode === 'direct' ? 'secondary' : 'ghost'}
                className="h-8 justify-center"
              >
                {t('character.directGenerate')}
              </Button>
              <Button
                type="button"
                onClick={() => setReferenceSubMode('extract')}
                variant={referenceSubMode === 'extract' ? 'secondary' : 'ghost'}
                className="h-8 justify-center"
              >
                {t('character.extractPrompt')}
              </Button>
            </div>
          </div>

          {referenceSubMode === 'extract' && (
            <Button
              type="button"
              onClick={handleExtractDescription}
              disabled={isExtracting || referenceImagesBase64.length === 0}
              variant="outline"
              className="w-full"
            >
              <AppIcon name="sparklesAlt" className="h-4 w-4" />
              {isExtracting ? t('aiDesign.generating') : t('character.extractFirst')}
            </Button>
          )}

          <CharacterCreationPreview
            referenceImagesBase64={referenceImagesBase64}
            fileInputRef={fileInputRef}
            onDrop={handleDrop}
            onFileSelect={handleFileSelect}
            onClearReference={handleClearReference}
          />

          <Button
            type="button"
            onClick={handleCreateWithReference}
            disabled={isSubmitting || !name.trim() || referenceImagesBase64.length === 0}
            variant={referenceSubMode === 'extract' ? 'secondary' : 'default'}
            className="w-full"
          >
            <AppIcon name="plus" className="h-4 w-4" />
            {isSubmitting ? t('common.creating') : t('character.convertToSheet')}
          </Button>
        </div>
      )}

      {createMode === 'description' && (
        <>
          {!isSubAppearance && (
            <div className="space-y-3 rounded-xl border border-border bg-muted/35 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <SparklesIcon className="h-4 w-4 text-accent" />
                <span>{t('aiDesign.title')}</span>
              </div>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={aiInstruction}
                  onChange={(e) => setAiInstruction(e.target.value)}
                  placeholder={t('aiDesign.placeholder')}
                  className="flex-1"
                  disabled={isAiDesigning}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleAiDesign()
                    }
                  }}
                />
                <Button
                  type="button"
                  onClick={handleAiDesign}
                  disabled={isAiDesigning || !aiInstruction.trim()}
                  variant="outline"
                  className="whitespace-nowrap"
                >
                  <SparklesIcon className="h-4 w-4" />
                  {isAiDesigning ? t('aiDesign.generating') : t('aiDesign.generate')}
                </Button>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              {isSubAppearance ? t('character.modifyDescription') : t('character.description')} <span className="text-destructive">*</span>
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder={isSubAppearance
                ? t('character.modifyDescriptionPlaceholder')
                : t('character.descPlaceholder')}
              className="resize-none"
            />
          </div>

          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting || (isSubAppearance
              ? !selectedCharacterId.trim() || !changeReason.trim() || !description.trim()
              : !name.trim() || !description.trim())}
            className="w-full"
          >
            <AppIcon name="plus" className="h-4 w-4" />
            {isSubmitting ? t('common.adding') : t('common.add')}
          </Button>
        </>
      )}
    </div>
  )
}
