import { DatePipe } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  viewChild,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router } from "@angular/router";
import { filter } from "rxjs";
import { PushInboxService } from "../push-inbox.service";
import { PushInboxItem } from "../push.service";

/** Campanita del layout con bandeja de avisos push de la cuenta actual. */
@Component({
  selector: "app-push-notifications-bell",
  standalone: true,
  imports: [DatePipe],
  templateUrl: "./push-notifications-bell.component.html",
  styleUrl: "./push-notifications-bell.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushNotificationsBellComponent {
  readonly inbox = inject(PushInboxService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  private readonly bellButton = viewChild<ElementRef<HTMLButtonElement>>("bellButton");
  private readonly panel = viewChild<ElementRef<HTMLElement>>("panel");

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.inbox.closePanel());
  }

  toggle(): void {
    const willOpen = !this.inbox.panelOpen();
    this.inbox.setPanelOpen(willOpen);
    if (willOpen) {
      queueMicrotask(() => this.panel()?.nativeElement.focus());
    }
  }

  close(): void {
    if (!this.inbox.panelOpen()) return;
    this.inbox.closePanel();
    this.bellButton()?.nativeElement.focus();
  }

  @HostListener("document:keydown.escape")
  onEscape(): void {
    if (this.inbox.panelOpen()) this.close();
  }

  openItem(item: PushInboxItem): void {
    void this.inbox.markRead(item);
    this.inbox.closePanel();
    const target = item.url?.trim() || "/";
    if (target.startsWith("/") && !target.startsWith("//")) {
      void this.router.navigateByUrl(target);
      return;
    }
    if (/^https:\/\//i.test(target)) {
      window.open(target, "_blank", "noopener,noreferrer");
    }
  }
}
