"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { ImagePlus, Trash2 } from "lucide-react";
import { nanoid } from "nanoid";
import type { Asset, AssetType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface UploadZoneProps {
  assets: Asset[];
  type: AssetType;
  onChange: (assets: Asset[]) => void;
  title: string;
}

export function UploadZone({ assets, onChange, type, title }: UploadZoneProps) {
  const onDrop = useCallback(
    async (files: File[]) => {
      const mapped = await Promise.all(
        files.map(async (file) => {
          const data = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });

          const asset: Asset = {
            id: nanoid(),
            type,
            url: data,
            meta: {
              name: file.name,
              size: file.size,
            },
          };

          return asset;
        }),
      );

      onChange([...assets, ...mapped]);
    },
    [assets, onChange, type],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp", ".svg"],
    },
  });

  const removeAsset = (id: string) => {
    onChange(assets.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={cn(
          "cursor-pointer rounded-2xl border border-dashed border-border bg-panel/60 p-5 text-center transition",
          isDragActive ? "border-accent bg-accent/5" : "hover:border-accent/50",
        )}
      >
        <input {...getInputProps()} />
        <ImagePlus className="mx-auto h-6 w-6 text-foreground/55" />
        <p className="mt-2 text-sm font-medium">{title}</p>
        <p className="mt-1 text-xs text-foreground/55">Перетащите файл или нажмите для выбора</p>
      </div>
      {assets.length > 0 ? (
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
          {assets.map((asset) => (
            <div key={asset.id} className="group relative overflow-hidden rounded-xl border border-border">
              <img src={asset.url} alt={asset.meta?.name || "asset"} className="h-24 w-full object-cover" />
              <Button
                size="icon"
                variant="danger"
                className="absolute right-1 top-1 h-7 w-7 opacity-0 transition group-hover:opacity-100"
                onClick={(event) => {
                  event.stopPropagation();
                  removeAsset(asset.id);
                }}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
