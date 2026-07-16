import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
  readonly navigation = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: '▦',
    },
    {
      label: 'Deliveries',
      path: '/deliveries',
      icon: '▤',
    },
    {
      label: 'Live tracking',
      path: '/live-tracking',
      icon: '◎',
    },
  ];
}
