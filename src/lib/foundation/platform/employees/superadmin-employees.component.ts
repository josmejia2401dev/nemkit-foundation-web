import { CommonModule, DatePipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, OnInit, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {
  PlatformEmployee,
  PlatformService,
} from "../platform.service";
import {
  DEFAULT_PAGE_SIZE,
  PaginationComponent,
} from "../../../shared/components/pagination/pagination.component";
import { pagedList } from "../../../shared/utils/paged-list";

@Component({
  selector: "app-superadmin-employees",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, DatePipe, FormsModule, PaginationComponent],
  templateUrl: "./superadmin-employees.component.html",
})
export class SuperadminEmployeesComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  private readonly platform = inject(PlatformService);

  search = "";
  role = "";
  status = "";
  recordStatus = "";

  private readonly list = pagedList<PlatformEmployee>(
    (page, limit) => this.platform.listEmployees({
      page,
      limit,
      search: this.search.trim() || undefined,
      role: this.role || undefined,
      status: this.status || undefined,
      recordStatus: this.recordStatus || undefined,
    }),
    { limit: this.pageSize, clearOnError: true },
  );
  readonly employees = this.list.items;
  readonly loading = this.list.loading;
  readonly page = this.list.page;
  readonly pageCount = this.list.pageCount;
  readonly total = this.list.total;

  readonly roleOptions = [
    { value: "admin", label: "Administrador" },
    { value: "cashier", label: "Cajero" },
    { value: "seller", label: "Vendedor" },
    { value: "courier", label: "Domiciliario" },
  ];

  ngOnInit(): void {
    this.load();
  }

  reload(): void {
    this.list.applyFilters();
  }

  load(): void {
    this.list.load();
  }

  goToPage(next: number): void {
    this.list.goToPage(next);
  }

  roleLabel(role: string): string {
    return this.roleOptions.find((option) => option.value === role)?.label ?? role;
  }

  statusLabel(employee: PlatformEmployee): string {
    if (employee.recordStatus === "deleted") return "Eliminado";
    return employee.status === "active" ? "Activo" : "Inactivo";
  }
}
