import { Component } from '@angular/core';
import { UsersComponent } from "../../components/admin/users/users.component";

@Component({
  selector: 'app-user-page',
  imports: [UsersComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss',
})
export class UserComponentPage {}
