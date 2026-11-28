import React, { useRef, useState } from 'react';
import {
  Search,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  UploadCloud,
  X,
  Loader2,
  Sparkles,
  CornerDownLeft,
  FileCheck2,
  RefreshCw,
} from 'lucide-react';
import {
  createSampleClaimImage,
  createSampleClaimPdf,
  formatFileSize,
} from '../utils/sampleMedia';

const INPUT_TABS = [
  { id: 'text', label: 'Text', icon: FileText, hint: 'Paste post or headline' },
  { id: 'image', label: 'Image', icon: ImageIcon, hint: 'Screenshot or meme' },
  { id: 'pdf', label: 'PDF', icon: FileSpreadsheet, hint: 'Report or article PDF' },
];

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export default function ClaimInputCard({
  selectedCategory,
  inputMode,
  onChangeInputMode,
  inputText,
  onChangeInputText,
  attachment,
  onChangeAttachment,
  onExampleClaim,
  onSubmit,
  onError,
  isLoading,
  textareaRef,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const imageInputRef = useRef(null);
  const pdfInputRef = useRef(null);

  const handleFileSelection = (file, expectedMode) => {
    if (!file || isReading) return;
    onError('');

    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    if (expectedMode === 'image' && !isImage) {
      onError('Please choose a PNG, JPG, WEBP, or GIF image file.');
      return;
    }

    if (expectedMode === 'pdf' && !isPdf) {
      onError('Please choose a valid PDF (.pdf) document.');
      return;
    }

    if (file.size > MAX_BYTES) {
      onError('File exceeds 10 MB. Please upload a smaller image or PDF.');
      return;
    }

    const reader = new FileReader();
    setIsReading(true);
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const base64 = dataUrl.split(',')[1] || '';
      if (!base64) {
        setIsReading(false);
        onError('The selected file could not be prepared. Please try another file.');
        return;
      }
      const resolvedMime =
        file.type || (expectedMode === 'pdf' ? 'application/pdf' : 'image/png');

      onChangeAttachment({
        name: file.name,
        mimeType: resolvedMime,
        size: file.size,
        data: base64,
        previewUrl: expectedMode === 'image' ? dataUrl : null,
      });
      setIsReading(false);
    };
    reader.onerror = () => {
      setIsReading(false);
      onError('Could not read the selected file. Please try another file.');
    };
    reader.onabort = () => {
      setIsReading(false);
      onError('File reading was interrupted. Please try again.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e, mode) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFileSelection(file, mode);
  };

  const handleInputChange = (e, mode) => {
    handleFileSelection(e.target.files?.[0], mode);
    e.target.value = '';
  };

  const handlePaste = (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          onChangeInputMode('image');
          handleFileSelection(file, 'image');
          break;
        }
      }
    }
  };

  const handleTrySampleImage = async () => {
    onError('');
    setIsReading(true);
    try {
      const sample = await createSampleClaimImage(selectedCategory);
      onChangeAttachment(sample);
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Could not create the sample image.');
    } finally {
      setIsReading(false);
    }
  };

  const handleTrySamplePdf = () => {
    onError('');
    const sample = createSampleClaimPdf(selectedCategory);
    onChangeAttachment(sample);
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !isLoading && !isReading) {
      onSubmit(e);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-6" onPaste={handlePaste}>
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-300/30 transition-all duration-300 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10">
        {/* Interactive Input Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-blue-50/40 px-3 py-3 sm:px-4">
          <div
            role="tablist"
            aria-label="Input format"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200/70 bg-white/80 p-1 shadow-sm"
          >
            {INPUT_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = inputMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`input-tab-${tab.id}`}
                  aria-controls={`input-panel-${tab.id}`}
                  aria-selected={active}
                  disabled={isReading}
                  onClick={() => {
                    onError('');
                    onChangeInputMode(tab.id);
                    if (
                      (tab.id === 'image' && attachment?.mimeType === 'application/pdf') ||
                      (tab.id === 'pdf' && attachment && attachment.mimeType !== 'application/pdf')
                    ) {
                      onChangeAttachment(null);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm ${
                    active
                      ? 'bg-blue-700 text-white shadow-sm shadow-blue-900/15'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden text-xs font-medium text-slate-500 sm:inline">
            {inputMode === 'text'
              ? 'Tip: Press Ctrl + Enter to check, or paste an image screenshot'
              : inputMode === 'image'
              ? 'Supports PNG, JPG, WEBP, GIF (max 10 MB)'
              : 'Supports PDF documents & articles (max 10 MB)'}
          </span>
        </div>

        {/* Section Content */}
        <div className="p-3 sm:p-4">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            aria-label="Choose an image"
            onChange={(e) => handleInputChange(e, 'image')}
          />
          <input
            ref={pdfInputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            aria-label="Choose a PDF document"
            onChange={(e) => handleInputChange(e, 'pdf')}
          />
          {inputMode === 'text' && (
            <div id="input-panel-text" role="tabpanel" aria-labelledby="input-tab-text" className="animate-fade-up">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Claim text</span>
                <span className="text-xs text-slate-400">{inputText.length}/4000</span>
              </div>
              <label htmlFor="claim-input" className="sr-only">
                Paste a social media post, headline, or paragraph to check
              </label>
              <textarea
                ref={textareaRef}
                id="claim-input"
                rows={5}
                maxLength={4000}
                value={inputText}
                onChange={(e) => onChangeInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Paste a ${selectedCategory.toLowerCase()} claim, social media post, headline, or multi-claim paragraph here...`}
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-300 focus:bg-white focus:outline-none"
              />
            </div>
          )}

          {inputMode === 'image' && (
            <div id="input-panel-image" role="tabpanel" aria-labelledby="input-tab-image" className="animate-fade-up space-y-3">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 ring-1 ring-blue-200/70">
                  <ImageIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Verify a claim from an image</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">We’ll inspect visible text, captions, and visual assertions in your screenshot or meme.</p>
                </div>
              </div>
              {!attachment || attachment.mimeType === 'application/pdf' ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => handleDrop(e, 'image')}
                  onClick={() => imageInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  aria-label="Upload an image by dropping it here or browsing your device"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      imageInputRef.current?.click();
                    }
                  }}
                  className={`group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all duration-200 ${
                    isDragging
                      ? 'scale-[1.01] border-blue-500 bg-blue-50 shadow-inner shadow-blue-100'
                      : 'border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/40 hover:border-blue-300 hover:from-blue-50/80 hover:to-indigo-50/50'
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-md shadow-blue-900/5 ring-1 ring-blue-100 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                    {isReading ? <Loader2 className="h-6 w-6 animate-spin" /> : <UploadCloud className="h-6 w-6" />}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    {isReading ? 'Preparing your image…' : 'Drop a screenshot, meme, or post image here'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    or <span className="font-semibold text-blue-700">browse your device</span> · paste an image with Ctrl+V
                  </p>
                  <span className="mt-4 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-500">PNG · JPG · WEBP · GIF · up to 10 MB</span>
                </div>
              ) : (
                <div className="animate-fade-up flex flex-col gap-4 rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-50/70 to-white p-3 shadow-sm sm:flex-row sm:items-center">
                  {attachment.previewUrl && (
                    <img
                      src={attachment.previewUrl}
                      alt={attachment.name}
                      className="h-28 w-full rounded-lg border border-slate-200 bg-white object-contain sm:w-44"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold uppercase text-emerald-800">
                        <FileCheck2 className="h-3 w-3" /> Image Ready
                      </span>
                      <span className="whitespace-nowrap text-xs text-slate-500">
                        {formatFileSize(attachment.size)}
                      </span>
                    </div>
                    <p title={attachment.name} className="mt-1.5 truncate text-sm font-semibold text-slate-900">
                      {attachment.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Ready to inspect text and visual claims in this image.
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
                    <button type="button" onClick={() => imageInputRef.current?.click()} disabled={isReading} className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50 disabled:opacity-50">
                      <RefreshCw className="h-3.5 w-3.5" /><span>Replace</span>
                    </button>
                    <button type="button" onClick={() => onChangeAttachment(null)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700">
                      <X className="h-3.5 w-3.5" /><span>Remove</span>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="image-context-input" className="sr-only">
                  Optional context or question about this image
                </label>
                <input
                  id="image-context-input"
                  type="text"
                  maxLength={4000}
                  value={inputText}
                  onChange={(e) => onChangeInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Optional: Add context or specify which claim in the image to verify..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>
          )}

          {inputMode === 'pdf' && (
            <div id="input-panel-pdf" role="tabpanel" aria-labelledby="input-tab-pdf" className="animate-fade-up space-y-3">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 ring-1 ring-indigo-200/70">
                  <FileSpreadsheet className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Verify claims in a PDF</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">Add a report, article, or document. We’ll review its text and identify factual claims to check.</p>
                </div>
              </div>
              {!attachment || attachment.mimeType !== 'application/pdf' ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => handleDrop(e, 'pdf')}
                  onClick={() => pdfInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  aria-label="Upload a PDF by dropping it here or browsing your device"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      pdfInputRef.current?.click();
                    }
                  }}
                  className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all duration-200 ${
                    isDragging
                      ? 'scale-[1.01] border-indigo-500 bg-indigo-50 shadow-inner shadow-indigo-100'
                      : 'border-slate-200 bg-gradient-to-br from-slate-50 to-indigo-50/40 hover:border-indigo-300 hover:from-indigo-50/80 hover:to-blue-50/50'
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-700 shadow-md shadow-indigo-900/5 ring-1 ring-indigo-100 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                    {isReading ? <Loader2 className="h-6 w-6 animate-spin" /> : <FileSpreadsheet className="h-6 w-6" />}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    {isReading ? 'Preparing your PDF…' : 'Drop a PDF article, report, or brochure here'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    or <span className="font-semibold text-indigo-700">browse your device</span>
                  </p>
                  <span className="mt-4 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-500">PDF documents · up to 10 MB</span>
                </div>
              ) : (
                <div className="animate-fade-up flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 to-white p-4 shadow-sm sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-900/20">
                      <FileSpreadsheet className="h-5 w-5" />
                      <span className="absolute -bottom-1 -right-1 rounded bg-rose-500 px-1 py-0.5 text-[8px] font-extrabold leading-none text-white">PDF</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold uppercase text-emerald-800">
                          <FileCheck2 className="h-3 w-3" /> PDF Ready
                        </span>
                        <span className="whitespace-nowrap text-xs text-slate-500">
                          {formatFileSize(attachment.size)}
                        </span>
                      </div>
                      <p title={attachment.name} className="mt-1 truncate text-sm font-semibold text-slate-900">
                        {attachment.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">Ready for claim extraction and verification.</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button type="button" onClick={() => pdfInputRef.current?.click()} disabled={isReading} className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-50 disabled:opacity-50">
                      <RefreshCw className="h-3.5 w-3.5" /><span>Replace</span>
                    </button>
                    <button type="button" onClick={() => onChangeAttachment(null)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700">
                      <X className="h-3.5 w-3.5" /><span>Remove</span>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="pdf-context-input" className="sr-only">
                  Optional focus question for this PDF
                </label>
                <input
                  id="pdf-context-input"
                  type="text"
                  maxLength={4000}
                  value={inputText}
                  onChange={(e) => onChangeInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Optional: Add a specific claim, section, or question to check in this PDF..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className="mt-3 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {inputMode === 'text' && (
                <>
                  <button
                    type="button"
                    onClick={onExampleClaim}
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
                  >
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    <span>Example Claim</span>
                  </button>
                </>
              )}

              {inputMode === 'image' && (
                <button
                  type="button"
                  onClick={handleTrySampleImage}
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
                >
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <span>Try Sample Image</span>
                </button>
              )}

              {inputMode === 'pdf' && (
                <button
                  type="button"
                  onClick={handleTrySamplePdf}
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
                >
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <span>Try Sample PDF</span>
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || isReading}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:from-blue-800 hover:to-indigo-800 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading || isReading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{isReading ? 'Preparing file…' : 'Checking…'}</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
                  <span>Check Claim</span>
                  <CornerDownLeft className="hidden h-3.5 w-3.5 opacity-60 sm:inline" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
