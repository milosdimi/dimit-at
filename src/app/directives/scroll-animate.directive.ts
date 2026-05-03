import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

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

  ngOnInit(): void {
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
