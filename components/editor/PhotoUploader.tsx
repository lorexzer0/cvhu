"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCvStore } from "@/store/cv-store";
import { compressImage, MAX_BASE64_BYTES, MAX_UPLOAD_BYTES } from "@/lib/image";

export function PhotoUploader() {
  const photo = useCvStore((s) => s.cv.personal.photo);
  const updatePersonal = useCvStore((s) => s.updatePersonal);
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    if (file.size > MAX_UPLOAD_BYTES) {
      setError("A kép túl nagy (max. 5 MB).");
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await compressImage(file);
      if (dataUrl.length > MAX_BASE64_BYTES * 1.4) {
        setError("A tömörített kép is túl nagy. Próbálj kisebb felbontásút.");
        return;
      }
      updatePersonal({ photo: dataUrl });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Hiba történt a kép feldolgozásakor.");
    } finally {
      setBusy(false);
    }
  }

  function clear() {
    updatePersonal({ photo: "" });
    setError(null);
  }

  return (
    <div>
      <span className="mb-1 block text-xs font-medium text-zinc-700">Fotó (opcionális)</span>
      <div className="flex items-center gap-3">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt="Feltöltött fotó"
            className="size-16 rounded-md object-cover ring-1 ring-zinc-200"
          />
        ) : (
          <div className="flex size-16 items-center justify-center rounded-md border border-dashed border-zinc-300 text-zinc-400">
            <ImageIcon className="size-5" aria-hidden />
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            {photo ? "Csere" : "Feltöltés"}
          </Button>
          {photo ? (
            <Button type="button" variant="ghost" size="sm" onClick={clear}>
              <Trash2 className="size-3.5" aria-hidden /> Eltávolítás
            </Button>
          ) : null}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFile}
      />
      {error ? <p className="mt-2 text-xs text-red-600">{error}</p> : null}
      <p className="mt-1 text-[10.5px] text-zinc-500">
        A kép a böngésződben marad. A Modern és Minimal sablon használja.
      </p>
    </div>
  );
}
