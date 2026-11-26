import { Directive, ElementRef, Input, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ScrollDirection = 'up' | 'left' | 'right' | 'scale';

@Directive({
  selector: '[scrollAnimate]',
  standalone: true,
})
export class ScrollAnimateDirective implements OnInit, OnDestroy {
  @Input('scrollAnimate') direction: ScrollDirection = 'up';
  @Input() saDelay = 0;

  private observer!: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  ngOnInit(): void {
    // Beim Vorrendern: nichts verstecken – Google & Co. sollen alles sehen
    if (!this.isBrowser || typeof IntersectionObserver === 'undefined') return;

    const host = this.el.nativeElement;
    const classMap: Record<ScrollDirection, string> = {
      up:    'sa-up',
      left:  'sa-left',
      right: 'sa-right',
      scale: 'sa-scale',
    };

    host.classList.add(classMap[this.direction]);
    if (this.saDelay) host.style.transitionDelay = `${this.saDelay}ms`;

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          host.classList.add('sa-visible');
          this.observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
    );

    this.observer.observe(host);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
