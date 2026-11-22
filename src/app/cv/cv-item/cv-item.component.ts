import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cv } from '../../models/cv.model';
import { DefaultImagePipe } from '../../pipes/default-image.pipe';

@Component({
  selector: 'app-cv-item',
  imports: [DefaultImagePipe, RouterLink],
  // Angular 22 : propriété host au lieu de @HostListener / @HostBinding
  host: {
    '(click)': 'onSelect()',
  },
  templateUrl: './cv-item.component.html',
  styleUrl: './cv-item.component.css',
})
export class CvItemComponent {
  readonly cv = input.required<Cv>();
  readonly selectCv = output<Cv>();

  onSelect(): void {
    this.selectCv.emit(this.cv());
  }
}
