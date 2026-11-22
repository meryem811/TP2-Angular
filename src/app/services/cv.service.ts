import { Service, signal } from '@angular/core';
import { Cv } from '../models/cv.model';

// Angular 22 : @Service() = raccourci de @Injectable({ providedIn: 'root' })
@Service()
export class CvService {
  readonly #cvs = signal<Cv[]>([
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

  /** Liste des cvs exposée en lecture seule (asReadonly). */
  readonly cvs = this.#cvs.asReadonly();

  getCvs(): Cv[] {
    return this.#cvs();
  }

  deleteCv(id: number): void {
    this.#cvs.update((cvs) => cvs.filter((cv) => cv.id !== id));
  }
}
