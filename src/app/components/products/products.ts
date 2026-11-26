import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';
import { ContactRequestService } from '../../services/contact-request.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, ScrollAnimateDirective],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class ProductsComponent {
  lang    = inject(LanguageService);
  contact = inject(ContactRequestService);

  readonly fakturioFeatures = [1, 2, 3, 4, 5, 6].map(n => `product.fakturio.f${n}`);
}
