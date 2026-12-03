import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactsPageComponent } from './contacts-page.component';

@Component({
  selector: 'app-foundation-contacts-overview-page',
  standalone: true,
  imports: [ContactsPageComponent],
  templateUrl: './contacts-overview-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsOverviewPageComponent {}
