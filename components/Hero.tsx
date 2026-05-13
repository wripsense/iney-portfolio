'use client';

import { useLang } from './LangContext';
import HeroPanel from './HeroPanel';

// Horse SVG silhouette path (same as original HTML)
const HORSE_PATH =
  'M580 640 C575 610 565 585 558 560 C551 535 550 510 558 488 C566 466 580 448 588 426 C596 404 596 380 585 360 C574 340 556 328 540 310 C524 292 514 270 504 248 C494 226 482 208 465 196 C448 184 428 180 408 184 C388 188 372 200 356 212 C340 224 322 234 305 238 C288 242 270 240 254 246 C238 252 226 266 220 282 C214 298 216 316 222 332 C228 348 238 362 240 378 C242 394 234 410 228 426 C222 442 218 460 220 478 C222 496 228 513 232 530 C236 547 236 564 232 580 C228 596 220 611 216 626 C212 641 212 656 216 670 L260 670 C258 655 260 640 265 626 C270 612 278 600 282 586 C286 572 284 557 280 543 C276 529 270 516 268 502 C266 488 268 474 275 462 C282 450 293 441 300 430 C307 419 310 406 306 393 C302 380 292 370 288 358 C284 346 286 333 292 322 C298 311 308 302 320 296 C332 290 346 288 360 290 C374 292 386 298 398 302 C410 306 422 308 434 306 C446 304 456 298 464 290 C472 282 478 272 486 264 C494 256 504 250 514 248 C524 246 535 248 544 254 C553 260 560 270 564 282 C568 294 568 308 564 320 C560 332 552 342 548 354 C544 366 544 380 548 392 C552 404 560 414 566 426 C572 438 575 452 572 466 C569 480 560 492 555 505 C550 518 548 533 550 548 C552 563 558 577 562 591 C566 605 567 620 565 635 C563 648 559 661 558 670 L600 670 C602 655 604 640 604 625 C604 610 600 595 596 580 C592 565 588 550 584 535 C580 520 576 504 576 488 C576 472 580 456 585 442 C590 428 596 415 598 400 C600 385 596 370 589 357 C596 370 604 383 608 398 C612 413 610 430 604 445 C598 460 589 473 586 488 C583 503 585 519 588 534 C591 549 595 563 597 578 C599 593 599 608 597 623 C595 636 591 649 590 661 C589 668 589 670 589 670 L620 670 C622 655 622 640 620 625 Z';

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="hero">
      {/* Background: horse video + overlay */}
      <div className="hero-bg">
        {/*
          TO ACTIVATE: replace the placeholder div below with:
          <video src="/videos/horse-bg.mp4" muted loop playsInline autoPlay />
        */}
        <div className="hero-bg-placeholder">
          <svg
            className="hero-horse-svg"
            viewBox="0 0 800 700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d={HORSE_PATH} fill="currentColor" opacity="0.08" />
          </svg>
        </div>
        <div className="hero-bg-overlay" />
      </div>

      {/* Subtle burgundy grid */}
      <div className="hero-grid" aria-hidden="true" />

      {/* Main content */}
      <div className="hero-content">
        <div className="hero-sys-label hi hi1">
          <span>{t('Визуальный архив', 'Visual archive')}</span>
        </div>
        <h1 className="hero-title hi hi2">INEY</h1>
        <p className="hero-name hi hi3">Denis Matlakh</p>
        <p className="hero-tagline hi hi4">
          {t(
            'Визуальная стратегия, short-form video, AI-production.',
            'Visual strategy, short-form video, AI-production.'
          )}
        </p>

        {/* Game-style menu — in-flow, scrolls away with hero */}
        <div className="game-menu hi hi5" role="list">
          {[
            { href: '#works',   num: '01', ru: 'Избранные работы',    en: 'Selected works',       primary: false },
            { href: '#archive', num: '02', ru: 'Архив / эксперименты', en: 'Archive / experiments', primary: false },
            { href: '#process', num: '03', ru: 'Процесс',              en: 'Process',               primary: false },
            { href: '#skills',  num: '04', ru: 'Навыки',               en: 'Skills',                primary: false },
            { href: '#contact', num: '05', ru: 'Начать',               en: 'Start',                 primary: true  },
          ].map(({ href, num, ru, en, primary }) => (
            <a
              key={href}
              href={href}
              className={`menu-item${primary ? ' menu-item-primary' : ''}`}
              role="listitem"
            >
              <div className="menu-marker" />
              <span className="menu-num">{num}</span>
              <span className="menu-label">{t(ru, en)}</span>
              <div className="menu-item-burg" />
            </a>
          ))}
        </div>
      </div>

      {/* Status panel with parallax */}
      <HeroPanel />

      {/* Scroll hint */}
      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span className="scroll-txt">{t('Прокрутить', 'Scroll')}</span>
      </div>
    </section>
  );
}
