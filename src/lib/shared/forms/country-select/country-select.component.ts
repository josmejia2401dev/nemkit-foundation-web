import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { SOUTH_AMERICA_COUNTRIES } from "./country-list";

/**
 * Selector accesible de país (Sudamérica) usado en el registro cuando el
 * navegador no logra detectar el país automáticamente.
 */
@Component({
  selector: "app-country-select",
  standalone: true,
  templateUrl: "./country-select.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountrySelectComponent {
  readonly value = input<string | null>(null);
  readonly hint = input("");
  readonly selectId = input("country");
  readonly valueChange = output<string>();

  readonly countries = SOUTH_AMERICA_COUNTRIES;

  onChange(event: Event): void {
    const selected = (event.target as HTMLSelectElement).value;
    if (selected) this.valueChange.emit(selected);
  }
}
