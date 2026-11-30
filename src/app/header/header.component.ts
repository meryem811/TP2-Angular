import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  protected readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly links = [
    { path: '/cv', label: 'Cv' },
    { path: '/todo', label: 'Todo' },
    { path: '/week-todo', label: 'Week Todo' },
    { path: '/mini-word', label: 'Mini word' },
    { path: '/color', label: 'Color' },
    { path: '/rainbow', label: 'Rainbow' },
  ];

  logout(): void {
    this.auth.logout();
    this.toast.info('Vous êtes déconnecté');
    this.router.navigate(['/login']);
  }
}
