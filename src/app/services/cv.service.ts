import { HttpClient, httpResource } from '@angular/common/http';
import { Service, Signal, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { API } from '../config/api.config';
import { Cv } from '../models/cv.model';

// Angular 22 : @Service() = raccourci de @Injectable({ providedIn: 'root' })
@Service()
export class CvService {
  private readonly http = inject(HttpClient);

  /** Fake cvs : utilisés comme repli quand l'API ne répond pas. */
  readonly #fakeCvs = signal<Cv[]>([
    new Cv(
      1, 'Trabelsi', 'Yasmine', 26, '55667788', 'Designer UI/UX', '',
      'Je conçois des interfaces simples et élégantes, centrées sur les besoins des utilisateurs.',
      'Le design, ce n\'est pas ce que l\'on voit, c\'est comment ça marche.'
    ),
    new Cv(
      2, 'Ben Salah', 'Karim', 29, '99887766', 'Ingénieur réseaux', '',
      'Spécialiste de l\'infrastructure et de la sécurité réseau, je garde les systèmes connectés et protégés.',
      'Un réseau fiable est un réseau dont personne ne parle.'
    ),
    new Cv(
      3, 'Gharbi', 'Sami', 41, '12345678', 'Enseignant', 'https://randomuser.me/api/portraits/men/32.jpg',
      'Enseignant passionné, j\'aime transmettre le goût de la programmation à mes étudiants.',
      'Enseigner, c\'est apprendre deux fois.'
    ),
    new Cv(
      4, 'Mansour', 'Omar', 22, '87654321', 'Étudiant en informatique', 'https://randomuser.me/api/portraits/men/45.jpg',
      'Étudiant curieux, je découvre Angular et je construis mes premiers projets web.',
      'Chaque bug corrigé est une leçon apprise.'
    ),
    new Cv(
      5, 'Hammami', 'Leila', 31, '11223344', 'Développeuse Full Stack', '',
      'Développeuse front et back, j\'aime transformer une idée en application complète.',
      'Le code propre est écrit pour les humains, pas pour les machines.'
    ),
  ]);

  /** Fake cvs exposés en lecture seule (asReadonly). */
  readonly fakeCvs = this.#fakeCvs.asReadonly();

  // ---------- Lecture (GET) : httpResource, recommandé pour les requêtes GET ----------
  // httpResource doit être créé dans un contexte d'injection :
  // ces méthodes sont donc appelées à l'initialisation d'un champ de composant.

  /** Resource de la liste des cvs (GET /personnes). */
  cvsResource() {
    return httpResource<Cv[]>(() => API.personnes, { defaultValue: [] });
  }

  /** Resource d'un cv (GET /personnes/:id), rechargée à chaque changement de l'id. */
  cvResource(id: Signal<number>) {
    return httpResource<Cv>(() => `${API.personnes}${id()}`);
  }

  getFakeCvById(id: number): Cv | undefined {
    return this.#fakeCvs().find((cv) => cv.id === id);
  }

  // ---------- Mutations : HttpClient (httpResource n'est pas fait pour DELETE) ----------

  /** DELETE /personnes/:id — nécessite le token, ajouté par l'authInterceptor. */
  deleteCv(id: number): Observable<{ count: number }> {
    return this.http.delete<{ count: number }>(`${API.personnes}${id}`);
  }

  /** Suppression locale d'un fake cv (mode hors ligne). */
  deleteFakeCv(id: number): void {
    this.#fakeCvs.update((cvs) => cvs.filter((cv) => cv.id !== id));
  }
}
