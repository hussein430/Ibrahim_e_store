import { Component, inject } from '@angular/core';
import { UserStore } from '../../core/stores/auth-store.service';

@Component({
  selector: 'app-admin-layout',
  imports: [],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss',
})
export class AdminLayoutComponent {
  readonly store = inject(UserStore);
}
