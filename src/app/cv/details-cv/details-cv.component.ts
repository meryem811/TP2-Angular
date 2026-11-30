import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, effect, inject, input, numberAttribute } from '@angular/core';
import { Router } from '@angular/router';
import { Cv } from '../../models/cv.model';
import { DefaultImagePipe } from '../../pipes/default-image.pipe';
import { AuthService } from '../../services/auth.service';
import { CvService } from '../../services/cv.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-details-cv',
  imports: [DefaultImagePipe],
  templateUrl: './details-cv.component.html',
  styleUrl: './details-cv.component.css',
})
export class DetailsCvComponent {
  private readonly cvService = inject(CvService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  /** Paramètre de route :id, injecté grâce à withComponentInputBinding(). */
  readonly id = input.required({ transform: numberAttribute });

  /** GET /personnes/:id — relancée automatiquement si l'id change. */
  protected readonly cvResource = this.cvService.cvResource(this.id);

  /** true quand l'API est en erreur et qu'on affiche un fake cv. */
  protected readonly isFake = computed(() => !!this.cvResource.error());

  protected readonly cv = computed<Cv | null>(() =>
    this.isFake() ? (this.cvService.getFakeCvById(this.id()) ?? null) : (this.cvResource.value() ?? null)
  );

  constructor() {
    effect(() => {
      if (this.cvResource.error()) {
        this.toast.error('Problème lors de la récupération du cv depuis l\'API');
      }
    });
  }

  supprimer(cv: Cv): void {
    const fullName = `${cv.firstname} ${cv.name}`;

    // Mode hors ligne : le cv affiché est un fake cv, on le supprime localement
    if (this.isFake()) {
      this.cvService.deleteFakeCv(cv.id);
      this.toast.success(`${fullName} a été supprimé (fake cvs)`);
      this.router.navigate(['/cv']);
      return;
    }

    // La suppression via l'API nécessite d'être authentifié
    if (!this.auth.isAuthenticated()) {
      this.toast.warning('Veuillez vous connecter pour supprimer un cv');
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    this.cvService.deleteCv(cv.id).subscribe({
      next: () => {
        this.toast.success(`${fullName} a été supprimé avec succès`);
        this.router.navigate(['/cv']);
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 401) {
          // token expiré ou invalide : on force une nouvelle connexion
          this.auth.logout();
          this.toast.error('Session expirée, veuillez vous reconnecter');
          this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
        } else {
          this.toast.error(`Impossible de supprimer ${fullName}`);
        }
      },
    });
  }
}
