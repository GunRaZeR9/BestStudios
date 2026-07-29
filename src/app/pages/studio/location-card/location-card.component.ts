import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

import { StudioLocation } from '../../../core/site.config';

@Component({
  selector: 'app-location-card',
  imports: [TranslatePipe],
  templateUrl: './location-card.component.html',
  styleUrl: './location-card.component.scss',
})
export class LocationCardComponent {
  readonly location = input.required<StudioLocation>();
  readonly open = output<void>();
}
