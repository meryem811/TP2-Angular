import { Pipe, PipeTransform } from '@angular/core';

/**
 * Retourne l'image par défaut si le chemin est vide ou n'est pas une url absolue
 * (l'API renvoie parfois un simple nom de fichier, ex : "tim_logo.png", non accessible).
 */
@Pipe({ name: 'defaultImage' })
export class DefaultImagePipe implements PipeTransform {
  transform(path: string | null | undefined, fallback = 'cv.svg'): string {
    const value = path?.trim();
    return value && /^https?:\/\//.test(value) ? value : fallback;
  }
}
