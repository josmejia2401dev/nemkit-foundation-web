
import { ChangeDetectionStrategy, Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ConfirmService } from '../../core/services/confirm.service';
import { NotificationService } from '../../core/services/notification.service';
import { DEFAULT_PAGE_SIZE, PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { Contact, ContactInput, ContactKind, ContactStatus, ContactsService } from './contacts.service';

@Component({
  selector: 'app-foundation-contacts-page',
  standalone: true,
  imports: [FormsModule, DialogModule, PaginationComponent],
  templateUrl: './contacts-page.component.html',
  styleUrl: './contacts-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactsPageComponent implements OnInit {
  readonly kind = input<ContactKind>('customers');
  readonly pageSize = DEFAULT_PAGE_SIZE;

  private readonly service = inject(ContactsService);
  private readonly notifications = inject(NotificationService);
  private readonly confirm = inject(ConfirmService);

  readonly contacts = signal<Contact[]>([]);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly page = signal(1);
  readonly pageCount = signal(1);
  readonly total = signal(0);
  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  search = '';
  status: 'all' | 'active' | 'inactive' = 'all';
  form: ContactInput = this.emptyForm();

  get title(): string {
    if (this.kind() === 'suppliers') return 'Proveedores';
    if (this.kind() === 'contacts') return 'Contactos';
    return 'Clientes';
  }

  get singular(): string {
    return this.kind() === 'suppliers' ? 'proveedor' : 'cliente';
  }

  get editable(): boolean {
    return this.kind() !== 'contacts';
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.service.list(this.kind(), {
      page: this.page(),
      limit: this.pageSize,
      search: this.search.trim(),
      ...(this.status !== 'all' ? { status: this.status } : {}),
    }).subscribe({
      next: (response) => {
        const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
        if (this.page() > totalPages) {
          this.page.set(totalPages);
          this.load();
          return;
        }
        this.contacts.set(response.data ?? []);
        this.pageCount.set(totalPages);
        this.total.set(response.pagination?.total ?? response.data?.length ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.notifications.error('No pudimos cargar los contactos');
      },
    });
  }

  applySearch(): void {
    this.page.set(1);
    this.load();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount()) return;
    this.page.set(page);
    this.load();
  }

  openCreate(): void {
    this.editingId.set(null);
    this.form = this.emptyForm();
    this.dialogOpen.set(true);
  }

  openEdit(contact: Contact): void {
    this.editingId.set(contact.id);
    this.form = {
      name: contact.name,
      documentNumber: contact.documentNumber ?? '',
      phone: contact.phone ?? '',
      email: contact.email ?? '',
      address: contact.address ?? '',
    };
    this.dialogOpen.set(true);
  }

  save(form: NgForm, _event?: Event): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    if (this.form.name.trim().length < 2) {
      form.control.get('name')?.setErrors({ minlength: true });
      form.control.markAllAsTouched();
      this.notifications.warn('Revisa el nombre', 'Escribe al menos dos caracteres.');
      return;
    }
    if (this.kind() === 'customers' && (this.form.phone?.trim().length ?? 0) < 7) {
      form.control.get('phone')?.setErrors({ minlength: true });
      form.control.markAllAsTouched();
      this.notifications.warn('Revisa el celular', 'El teléfono es obligatorio para clientes.');
      return;
    }
    this.saving.set(true);
    const id = this.editingId();
    const request = id
      ? this.service.update(this.kind(), id, this.form)
      : this.service.create(this.kind(), this.form);
    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.dialogOpen.set(false);
        this.notifications.success(id ? 'Contacto actualizado' : 'Contacto creado');
        this.load();
      },
      error: () => {
        this.saving.set(false);
        this.notifications.error('No pudimos guardar el contacto');
      },
    });
  }

  async toggleStatus(contact: Contact): Promise<void> {
    const next: ContactStatus = contact.status === 'active' ? 'inactive' : 'active';
    const ok = await this.confirm.ask({
      title: next === 'inactive' ? `Desactivar ${this.singular}` : `Activar ${this.singular}`,
      message: `${contact.name} quedará ${next === 'inactive' ? 'inactivo' : 'activo'}.`,
      confirmLabel: next === 'inactive' ? 'Desactivar' : 'Activar',
      cancelLabel: 'Cancelar',
      severity: next === 'inactive' ? 'danger' : 'info',
    });
    if (!ok) return;
    this.service.setStatus(this.kind(), contact.id, next).subscribe({
      next: () => {
        this.notifications.success(next === 'inactive' ? 'Contacto desactivado' : 'Contacto activado');
        this.load();
      },
    });
  }

  private emptyForm(): ContactInput {
    return { name: '', documentNumber: '', phone: '', email: '', address: '' };
  }
}
