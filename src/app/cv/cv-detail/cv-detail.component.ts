import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cv } from '../../models/cv.model';
import { EmbaucheService } from '../../services/embauche.service';
import { DefaultImagePipe } from '../../pipes/default-image.pipe';

/**
 * Rotating card: the front shows the person, hovering flips it (rotateY 180°)
 * to show the back with the job description and the "embaucher" button.
 */
@Component({
  selector: 'app-cv-detail',
  imports: [DefaultImagePipe, RouterLink],
  templateUrl: './cv-detail.component.html',
  styleUrl: './cv-detail.component.css',
})
export class CvDetailComponent {
  readonly cv = input<Cv | null>(null);
  private readonly embaucheService = inject(EmbaucheService);

  embaucher(cv: Cv): void {
    this.embaucheService.embaucher(cv);
  }
}
