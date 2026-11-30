import { Routes } from '@angular/router';
import { CvComponent } from './cv.component';
import { DetailsCvComponent } from './details-cv/details-cv.component';

/** Slice de routes de la feature Cv (routes filles préfixées par "cv"). */
export const CV_ROUTES: Routes = [
  {
    path: 'cv',
    children: [
      { path: '', component: CvComponent },
      { path: ':id', component: DetailsCvComponent },
    ],
  },
];
