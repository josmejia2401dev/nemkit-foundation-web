
import { ChangeDetectionStrategy, Component, OnInit, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { PlatformService, PlatformCompany } from "../platform.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../shared/components/pagination/pagination.component";
import { injectBusinessTypeLabel } from "../business-type-label";
import { pagedList } from "../../../shared/utils/paged-list";

@Component({
  selector: "app-superadmin-companies",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, PaginationComponent],
  templateUrl: "./superadmin-companies.component.html",
})
export class SuperadminCompaniesComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  private platform = inject(PlatformService);
  readonly businessTypeLabel = injectBusinessTypeLabel();

  search = "";

  private readonly list = pagedList<PlatformCompany>(
    (page, limit) => this.platform.listCompanies({
      page,
      limit,
      search: this.search.trim() || undefined,
    }),
    { limit: this.pageSize },
  );
  readonly companies = this.list.items;
  readonly loading = this.list.loading;
  readonly page = this.list.page;
  readonly pageCount = this.list.pageCount;
  readonly total = this.list.total;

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
}
