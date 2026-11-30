import { Component, computed, effect, inject, signal } from '@angular/core';
import { Cv } from '../models/cv.model';
import { CvService } from '../services/cv.service';
import { ToastService } from '../services/toast.service';
import { CvListComponent } from './cv-list/cv-list.component';
import { CvDetailComponent } from './cv-detail/cv-detail.component';
import { EmbaucheComponent } from '../embauche/embauche.component';

@Component({
  selector: 'app-cv',
  imports: [CvListComponent, CvDetailComponent, EmbaucheComponent],
  templateUrl: './cv.component.html',
})
export class CvComponent {
  private readonly cvService = inject(CvService);
  private readonly toast = inject(ToastService);

  /** GET /personnes via httpResource : value, error, isLoading sont des signaux. */
  protected readonly cvsResource = this.cvService.cvsResource();

  /** Cvs de l'API, ou les fake cvs si l'API est en erreur. */
  readonly cvs = computed<Cv[]>(() =>
    // error() doit être lu avant value() : value() lève une exception en état d'erreur
    this.cvsResource.error() ? this.cvService.fakeCvs() : this.cvsResource.value()
  );
  readonly selectedCv = signal<Cv | null>(null);

  constructor() {
    effect(() => {
      if (this.cvsResource.error()) {
        this.toast.error('Problème de connexion à l\'API : affichage des fake cvs');
      }
    });
  }
}
