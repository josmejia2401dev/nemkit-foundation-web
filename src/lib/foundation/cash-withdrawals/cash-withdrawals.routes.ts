import { Routes } from '@angular/router';
import { CashWithdrawalsPageComponent } from './cash-withdrawals-page.component';

/** Ruta relativa para montar los retiros de caja en cualquier producto. */
export const foundationCashWithdrawalsRoutes: Routes = [
  { path: 'cash-withdrawals', component: CashWithdrawalsPageComponent },
];
