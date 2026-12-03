import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactsPageComponent } from '../contacts/contacts-page.component';

@Component({
  selector: 'app-foundation-suppliers-page',
  standalone: true,
  imports: [ContactsPageComponent],
  templateUrl: './suppliers-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuppliersPageComponent {}
