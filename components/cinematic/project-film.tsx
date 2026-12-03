"use client"

import Image from "next/image"
import Link from "next/link"
import * as Dialog from "@radix-ui/react-dialog"
import { useState } from "react"
import { ArrowUpRight, Play, X } from "lucide-react"
import { productFilms, filmLength, filmEmbedUrl } from "@/lib/project-films"
import type { ProductFilm } from "@/lib/project-films"
import "./project-film.css"

export function FilmPlayer({ film, autoStart = false }: { film: ProductFilm; autoStart?: boolean }) {
  // The YouTube player loads only when the viewer asks for the film; until then the
  // poster stands in, so the page carries no third-party weight.
  const [started, setStarted] = useState(autoStart)
  return (
    <div className="film-player" data-film-player={film.slug} data-started={started}>
      {started
        ? <iframe src={filmEmbedUrl(film, true)} title={`${film.name} product film`} loading="eager"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <>
            <Image className="film-poster" src={film.poster} alt="" fill sizes="(max-width: 767px) 94vw, 80vw" />
            <button className="film-start" type="button" onClick={() => setStarted(true)} aria-label={`Watch ${film.name} film, ${filmLength(film.duration)}`}>
              <span className="film-start-control"><Play size={23} fill="currentColor" aria-hidden /><span>Watch film <span className="film-start-time">{filmLength(film.duration)}</span></span></span>
            </button>
            <noscript><iframe src={filmEmbedUrl(film, false)} title={`${film.name} product film`} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /><style>{`.film-start { display: none !important; }`}</style></noscript>
          </>}
    </div>
  )
}

function FilmLaunch({ film }: { film: ProductFilm }) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button className="film-card" type="button" aria-label={`Watch ${film.name} film, ${filmLength(film.duration)}`}>
          <span className="film-card-heading"><span><Image src={film.mark} alt="" width={30} height={30} />{film.name}</span><span>{filmLength(film.duration)}</span></span>
          <span className="film-card-picture"><Image src={film.poster} alt={`${film.name} product preview`} fill sizes="(max-width: 767px) 88vw, 29vw" /><span className="film-card-play"><Play size={24} fill="currentColor" aria-hidden /></span></span>
        </button>
      </Dialog.Trigger>
      {open && <Dialog.Portal>
        <Dialog.Overlay className="film-overlay" />
        <Dialog.Content className="film-dialog" aria-describedby={undefined}>
          <div className="film-dialog-toolbar"><Dialog.Title>{film.name} film <span>{filmLength(film.duration)}</span></Dialog.Title><Dialog.Close className="film-close" aria-label="Close film"><X size={24} aria-hidden /></Dialog.Close></div>
          <FilmPlayer film={film} autoStart />
          <div className="film-dialog-links"><Link href={`/films/${film.slug}`}>Open film page <ArrowUpRight size={15} aria-hidden /></Link>{film.appUrl && <a href={film.appUrl} target="_blank" rel="noopener noreferrer">Try {film.name} <ArrowUpRight size={15} aria-hidden /></a>}</div>
        </Dialog.Content>
      </Dialog.Portal>}
    </Dialog.Root>
  )
}

export function FilmShelf() {
  return (
    <section id="product-films" className="film-shelf p-wrap" aria-labelledby="product-films-title">
      <div className="film-shelf-heading"><div><p className="film-eyebrow">Product films</p><h3 id="product-films-title">See how<br />the apps work.</h3></div><p>From the first action to the details behind it.</p></div>
      <div className="film-shelf-grid">{productFilms.map(film => <FilmLaunch key={film.slug} film={film} />)}</div>
      <noscript><p className="film-static-links">{productFilms.map(film => <a key={film.slug} href={`/films/${film.slug}`}>Watch {film.name} <ArrowUpRight size={15} aria-hidden /></a>)}</p></noscript>
    </section>
  )
}
