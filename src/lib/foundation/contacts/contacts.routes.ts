import { Routes } from '@angular/router';
import { CustomersPageComponent } from '../customers/customers-page.component';
import { SuppliersPageComponent } from '../suppliers/suppliers-page.component';
import { ContactsOverviewPageComponent } from './contacts-overview-page.component';

/**
 * Rutas relativas para montar el directorio transversal dentro del espacio de
 * cualquier producto. El producto solo las agrega a sus rutas de rol.
 */
export const foundationContactsRoutes: Routes = [
  { path: 'customers', component: CustomersPageComponent },
  { path: 'suppliers', component: SuppliersPageComponent },
  { path: 'contacts', component: ContactsOverviewPageComponent },
];
