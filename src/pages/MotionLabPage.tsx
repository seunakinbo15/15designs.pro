import React, { useEffect, useRef, useState } from 'react';
import { Film, Pencil, Play, Plus, Trash2, Upload } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MotionVideoItem } from '../data/consultancyData';
import { PageMeta } from '../components/PageMeta';

interface UploadedVideoRecord {
  id: string;
  index: string;
  title: string;
  src: string;
  client: string;
  objective: string;
  hook: string;
  format: string;
  isUploaded: true;
}

export function MotionLabPage() {
  const { t, lang } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const slotFileInputRef = useRef<HTMLInputElement | null>(null);
  const targetSlotIdRef = useRef<string | null>(null);
  const createdUrlsRef = useRef<string[]>([]);

  const [uploadedVideos, setUploadedVideos] = useState<UploadedVideoRecord[]>(
    []
  );
  const [slotOverrides, setSlotOverrides] = useState<Record<string, string>>(
    {}
  );
  const [noteOverrides, setNoteOverrides] = useState<
    Record<
      string,
      Partial<Pick<MotionVideoItem, 'title' | 'client' | 'objective' | 'hook'>>
    >
  >({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [unavailableSrc, setUnavailableSrc] = useState<Record<string, boolean>>(
    {}
  );

  useEffect(() => {
    return () => {
      createdUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const mergedVideos: MotionVideoItem[] = [
    ...t.motionLab.defaultVideos.map((v) => ({
      ...v,
      src: slotOverrides[v.id] ?? v.src,
      isUploaded: Boolean(slotOverrides[v.id]),
      ...(noteOverrides[v.id] ?? {}),
    })),
    ...uploadedVideos.map((v) => ({
      ...v,
      ...(noteOverrides[v.id] ?? {}),
    })),
  ];

  const handleUploadNewClip = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    createdUrlsRef.current.push(objectUrl);

    const nextNum = String(mergedVideos.length + 1).padStart(2, '0');
    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
    const newId = `local-preview-${Date.now()}`;

    const newItem: UploadedVideoRecord = {
      id: newId,
      index: lang === 'fr' ? `CAMPAGNE ${nextNum}` : `CAMPAIGN ${nextNum}`,
      title:
        cleanName ||
        (lang === 'fr' ? 'Aperçu Spot Commercial' : 'Commercial Ad Preview'),
      src: objectUrl,
      client:
        lang === 'fr' ? 'Client en Démonstration' : 'Client Demo Showcase',
      objective:
        lang === 'fr'
          ? 'Acquisition Directe & Autorité de Marque'
          : 'Direct Acquisition & Brand Authority',
      hook:
        lang === 'fr'
          ? 'Cliquez sur « Modifier les Notes Stratégiques » pour personnaliser le brief en direct.'
          : 'Click "Edit Strategy Notes" to tailor this campaign hook and client brief live.',
      format: `${file.type.includes('webm') ? 'WEBM' : 'MP4'} · ${t.motionLab.livePreviewTag}`,
      isUploaded: true,
    };

    setUploadedVideos((prev) => [...prev, newItem]);
    setEditingId(newId);
    e.target.value = '';
  };

  const handleUploadIntoSlot = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const slotId = targetSlotIdRef.current;
    if (!file || !slotId) return;

    const objectUrl = URL.createObjectURL(file);
    createdUrlsRef.current.push(objectUrl);

    setSlotOverrides((prev) => ({ ...prev, [slotId]: objectUrl }));
    setUnavailableSrc((prev) => ({ ...prev, [objectUrl]: false }));
    targetSlotIdRef.current = null;
    e.target.value = '';
  };

  const triggerSlotUpload = (slotId: string) => {
    targetSlotIdRef.current = slotId;
    slotFileInputRef.current?.click();
  };

  const handleRemoveUploaded = (id: string) => {
    const target = uploadedVideos.find((v) => v.id === id);
    if (target) {
      URL.revokeObjectURL(target.src);
    }
    setUploadedVideos((prev) => prev.filter((v) => v.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const updateField = (
    id: string,
    field: 'title' | 'client' | 'objective' | 'hook',
    value: string
  ) => {
    setNoteOverrides((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? {}),
        [field]: value,
      },
    }));
  };

  return (
    <>
      <PageMeta
        title={t.meta.motionLab.title}
        description={t.meta.motionLab.description}
        path="/motion-lab"
      />

      <section className="min-h-[calc(100vh-72px)] bg-[#0A0A0A] py-16 text-[#FFFFFF] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          {/* Page Header */}
          <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3.5">
                <img
                  src="/brand/2.svg"
                  alt="15Designs Signal Yellow Emblem"
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 border border-white/15 object-contain"
                />
                <p className="editorial-kicker text-[#FFF000]">
                  {t.motionLab.kicker}
                </p>
              </div>

              <h1 className="editorial-display mt-6 text-[clamp(2.35rem,5.2vw,4.5rem)] text-[#FFFFFF]">
                {t.motionLab.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-[1rem] sm:text-[1.125rem] leading-[1.65] text-[#A3A3A3]">
                {t.motionLab.subtext}
              </p>
            </div>

            {/* Interactive Live Client Demo Uploader Control */}
            <div className="flex flex-col items-start lg:col-span-5 lg:items-end">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm"
                onChange={handleUploadNewClip}
                className="sr-only"
                aria-label={t.motionLab.uploadButton}
              />
              <input
                ref={slotFileInputRef}
                type="file"
                accept="video/mp4,video/webm"
                onChange={handleUploadIntoSlot}
                className="sr-only"
                aria-label={t.motionLab.uploadButton}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 bg-[#FFF000] px-6 py-3 text-xs font-black uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFFFFF] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.motionLab.uploadButton.replace(/^\+\s*/, '')}</span>
              </button>

              <p className="mt-2.5 text-xs text-[#737373] lg:text-right">
                {t.motionLab.uploadHint}
              </p>
            </div>
          </div>

          {/* 2-Column Video Theater Grid */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {mergedVideos.map((video) => {
              const isMissingFile = Boolean(unavailableSrc[video.src]);
              const isEditing = editingId === video.id;
              const isCustomAdded = uploadedVideos.some(
                (u) => u.id === video.id
              );

              return (
                <article
                  key={video.id}
                  className="flex flex-col border border-white/15 bg-[#111111]"
                >
                  {/* Theater Header Bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-bold uppercase tracking-[0.12em] text-[#FFF000] shrink-0 tabular-nums">
                        {video.index}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                      <span className="truncate font-medium text-[#D4D4D4]">
                        {video.title}
                      </span>
                    </div>

                    <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.08em] text-[#8A8A8A]">
                      {video.format}
                    </span>
                  </div>

                  {/* 16:9 Video Player with Sleek Architectural Poster Fallback */}
                  <div className="relative aspect-video w-full overflow-hidden border-b border-white/15 bg-[#0A0A0A]">
                    {!isMissingFile ? (
                      <video
                        key={video.src}
                        src={video.src}
                        controls
                        preload="metadata"
                        playsInline
                        onError={() =>
                          setUnavailableSrc((prev) => ({
                            ...prev,
                            [video.src]: true,
                          }))
                        }
                        className="h-full w-full bg-[#0A0A0A] object-cover"
                      />
                    ) : (
                      <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-20"
                          style={{
                            backgroundSize: '48px 48px',
                            backgroundImage:
                              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                          }}
                        />

                        <div className="relative flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFF000]">
                            <Film className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.motionLab.posterPendingLabel}</span>
                          </span>
                          <img
                            src="/brand/2.svg"
                            alt=""
                            aria-hidden="true"
                            width={24}
                            height={24}
                            className="h-6 w-6 opacity-90"
                          />
                        </div>

                        <div className="relative my-auto flex flex-col items-start py-4">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-11 w-11 items-center justify-center border border-[#FFF000] bg-[#FFF000]/10 text-[#FFF000]">
                              <Play
                                className="h-4 w-4 translate-x-[1px]"
                                aria-hidden="true"
                              />
                            </span>
                            <div>
                              <p className="text-base sm:text-lg font-extrabold tracking-tight text-[#FFFFFF]">
                                {video.client}
                              </p>
                              <p className="text-xs text-[#A3A3A3]">
                                {video.objective}
                              </p>
                            </div>
                          </div>
                          <p className="mt-4 max-w-md text-xs leading-relaxed text-[#8A8A8A]">
                            {t.motionLab.posterPendingSub}
                          </p>
                        </div>

                        <div className="relative flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                          <span className="truncate font-mono text-[11px] text-[#737373]">
                            {video.src}
                          </span>
                          <button
                            type="button"
                            onClick={() => triggerSlotUpload(video.id)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 border border-white/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:border-[#FFF000] hover:bg-[#FFF000] hover:text-[#0A0A0A] cursor-pointer whitespace-nowrap"
                          >
                            <Upload className="h-3 w-3" aria-hidden="true" />
                            <span>
                              {lang === 'fr' ? 'Charger .MP4' : 'Load .MP4'}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Creative Strategy Breakdown */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#A3A3A3]">
                            {t.motionLab.labels.titleField}
                          </label>
                          <input
                            type="text"
                            value={video.title}
                            onChange={(e) =>
                              updateField(video.id, 'title', e.target.value)
                            }
                            className="mt-1.5 w-full border border-white/20 bg-[#0A0A0A] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#FFF000] focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#A3A3A3]">
                              {t.motionLab.labels.clientField}
                            </label>
                            <input
                              type="text"
                              value={video.client}
                              onChange={(e) =>
                                updateField(video.id, 'client', e.target.value)
                              }
                              className="mt-1.5 w-full border border-white/20 bg-[#0A0A0A] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#FFF000] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#A3A3A3]">
                              {t.motionLab.labels.objectiveField}
                            </label>
                            <input
                              type="text"
                              value={video.objective}
                              onChange={(e) =>
                                updateField(
                                  video.id,
                                  'objective',
                                  e.target.value
                                )
                              }
                              className="mt-1.5 w-full border border-white/20 bg-[#0A0A0A] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#FFF000] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#A3A3A3]">
                            {t.motionLab.labels.hookField}
                          </label>
                          <textarea
                            rows={2}
                            value={video.hook}
                            onChange={(e) =>
                              updateField(video.id, 'hook', e.target.value)
                            }
                            className="mt-1.5 w-full border border-white/20 bg-[#0A0A0A] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#FFF000] focus:outline-none"
                          />
                        </div>
                      </div>
                    ) : (
                      <dl className="divide-y divide-white/10">
                        <div className="grid grid-cols-1 gap-1 pb-3.5 sm:grid-cols-12 sm:gap-4">
                          <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A8A8A] sm:col-span-4">
                            {t.motionLab.labels.client}
                          </dt>
                          <dd className="text-sm font-bold text-[#FFFFFF] sm:col-span-8">
                            {video.client}
                          </dd>
                        </div>

                        <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                          <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A8A8A] sm:col-span-4">
                            {t.motionLab.labels.objective}
                          </dt>
                          <dd className="text-sm font-medium text-[#E5E5E5] sm:col-span-8">
                            {video.objective}
                          </dd>
                        </div>

                        <div className="grid grid-cols-1 gap-1 pt-3.5 sm:grid-cols-12 sm:gap-4">
                          <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A8A8A] sm:col-span-4">
                            {t.motionLab.labels.hook}
                          </dt>
                          <dd className="text-sm leading-relaxed text-[#A3A3A3] sm:col-span-8">
                            {video.hook}
                          </dd>
                        </div>
                      </dl>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setEditingId(isEditing ? null : video.id)
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#D4D4D4] transition-colors hover:text-[#FFF000] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isEditing
                            ? t.motionLab.labels.doneEditing
                            : t.motionLab.labels.editDetails}
                        </span>
                      </button>

                      {isCustomAdded && (
                        <button
                          type="button"
                          onClick={() => handleRemoveUploaded(video.id)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#8A8A8A] transition-colors hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.motionLab.labels.removeClip}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
