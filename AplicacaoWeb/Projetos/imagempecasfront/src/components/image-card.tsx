"use client";
import Image from "next/image";
import { useState } from "react";
import { formatBytes, formatDate, type PartImage } from "@/lib/images";
import { Icon } from "./ui";

interface ImageCardProps {
  item: Omit<PartImage, "size" | "extension"> & {
    size?: number;
    extension?: string;
  };
  open: () => void;
  fresh: boolean;
}

export function ImageCard({
  item,
  open,
  fresh,
}: ImageCardProps) {
  const { size = 0, extension = "Não informado" } = item;
  const [failed, setFailed] = useState(false);
  return (
    <article className={`image-card ${fresh ? "new-image" : ""}`}>
      <div className="card-image-actions">
        <a
          className="thumbnail"
          href={item.url}
          download={`${item.name}.${(item.extension || "jpeg").toLowerCase()}`}
          aria-label={`Baixar imagem de ${item.name}`}
        >
          {failed ? (
            <span className="image-unavailable">Imagem indisponível</span>
          ) : (
            <Image
              src={item.url}
              alt={item.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
              unoptimized
              onError={() => setFailed(true)}
            />
          )}
          {fresh && <span className="new-badge">Recém-cadastrada</span>}
          <span className="zoom-hint">
            <Icon name="download" />
            Clique para baixar
          </span>
        </a>
        <button
          type="button"
          className="card-preview"
          onClick={open}
          aria-label={`Ampliar imagem de ${item.name}`}
        >
          <Icon name="zoom" />
          Ampliar
        </button>
      </div>
      <div className="card-details">
        <h2>{item.name}</h2>
        {!!item.tags?.length && (
          <div className="tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
        <div className="card-rule" aria-hidden="true" />
        <div className="image-meta">
          <span>
            Formato: <b>{extension}</b>
          </span>
          <span>
            Tamanho: <b>{formatBytes(size, 2)}</b>
          </span>
          <span>
            Data: <b>{formatDate(item.uploadDate)}</b>
          </span>
        </div>
      </div>
    </article>
  );
}
