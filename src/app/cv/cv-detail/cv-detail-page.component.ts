import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Cv } from '../../models/cv.model';
import { CvService } from '../../services/cv.service';
import { CvDetailComponent } from './cv-detail.component';

@Component({
  selector: 'app-cv-detail-page',
  imports: [CvDetailComponent, RouterLink],
  templateUrl: './cv-detail-page.component.html',
})
export class CvDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly cvService = inject(CvService);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly cv = computed(() => {
    const id = Number(this.params().get('id'));
    return Number.isInteger(id) ? (this.cvService.cvs().find((cv) => cv.id === id) ?? null) : null;
  });

  deleteCv(cv: Cv): void {
    this.cvService.deleteCv(cv.id);
    void this.router.navigate(['/cv']);
  }
}
