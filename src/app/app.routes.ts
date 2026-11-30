import { Routes } from '@angular/router';
import { TtcComponent } from './ttc/ttc.component';
import { TodoComponent } from './todo/todo.component';
import { WeekTodoComponent } from './week-todo/week-todo.component';
import { MiniWordComponent } from './mini-word/mini-word.component';
import { ColorComponent } from './color/color.component';
import { RainbowDemoComponent } from './rainbow/rainbow-demo.component';
import { LoginComponent } from './auth/login/login.component';
import { CV_ROUTES } from './cv/cv.routes';
import { authGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: TtcComponent },
  ...CV_ROUTES,
  // Routes sécurisées : réservées aux utilisateurs connectés
  { path: 'todo', component: TodoComponent, canActivate: [authGuard] },
  { path: 'week-todo', component: WeekTodoComponent, canActivate: [authGuard] },
  { path: 'mini-word', component: MiniWordComponent },
  { path: 'color', component: ColorComponent },
  { path: 'rainbow', component: RainbowDemoComponent },
  // Un utilisateur déjà connecté ne peut pas accéder au login
  { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
  { path: '**', redirectTo: '' },
];
