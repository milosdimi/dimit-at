import { Component, inject } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero';
import { AboutComponent } from '../../components/about/about';
import { ServicesComponent } from '../../components/services/services';
import { ProcessComponent } from '../../components/process/process';
import { ProductsComponent } from '../../components/products/products';
import { ProjectsComponent } from '../../components/projects/projects';
import { TestimonialsComponent } from '../../components/testimonials/testimonials';
import { FaqComponent } from '../../components/faq/faq';
import { BlogTeaserComponent } from '../../components/blog-teaser/blog-teaser';
import { ContactComponent } from '../../components/contact/contact';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';

/** Startseite: alle Sektionen untereinander. */
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent, AboutComponent, ServicesComponent, ProcessComponent, ProductsComponent,
    ProjectsComponent, TestimonialsComponent, FaqComponent, BlogTeaserComponent, ContactComponent, ScrollAnimateDirective,
  ],
  template: `
    <app-hero />
    <app-about />
    <app-services />
    <app-process />
    <app-products />
    <app-projects />
    <app-testimonials />
    <app-blog-teaser />

    <section class="section" id="faq">
      <div class="container">
        <header class="section-header" scrollAnimate="up">
          <span class="tag">{{ lang.t()['faq.tag'] }}</span>
          <h2>{{ lang.t()['faq.title'] }}</h2>
          <p>{{ lang.t()['faq.subtitle'] }}</p>
        </header>
        <app-faq prefix="faq" [count]="6" />
      </div>
    </section>

    <app-contact />
  `,
})
export class HomePage {
  lang = inject(LanguageService);
}
