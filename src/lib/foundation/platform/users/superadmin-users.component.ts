
import { ChangeDetectionStrategy, Component, OnInit, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { PlatformService, PlatformUser } from "../platform.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../shared/components/pagination/pagination.component";
import { pagedList } from "../../../shared/utils/paged-list";

@Component({
  selector: "app-superadmin-users",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, PaginationComponent],
  templateUrl: "./superadmin-users.component.html",
})
export class SuperadminUsersComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  private platform = inject(PlatformService);

  search = "";
  kind = "";

  private readonly list = pagedList<PlatformUser>(
    (page, limit) => this.platform.listUsers({
      page,
      limit,
      search: this.search.trim() || undefined,
      kind: this.kind || undefined,
    }),
    { limit: this.pageSize },
  );
  readonly users = this.list.items;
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
