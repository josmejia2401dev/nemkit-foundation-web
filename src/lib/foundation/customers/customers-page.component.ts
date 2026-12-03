import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactsPageComponent } from '../contacts/contacts-page.component';

@Component({
  selector: 'app-foundation-customers-page',
  standalone: true,
  imports: [ContactsPageComponent],
  templateUrl: './customers-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomersPageComponent {}
