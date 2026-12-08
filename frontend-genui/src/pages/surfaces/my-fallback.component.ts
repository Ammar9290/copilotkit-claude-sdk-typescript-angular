// ADDED: the page's error-boundary config names `MyFallback` and only describes it ("A component with the
// inputs `message` and `componentId`, and `retry` if it declares it").
import { Component, input } from "@angular/core";

@Component({
  selector: "app-my-fallback",
  template: `
    <div role="alert" style="font-size:12px;color:#b91c1c">
      {{ componentId() }}: {{ message() }}
      @if (retry(); as retry) {
        <button (click)="retry()">Try again</button>
      }
    </div>
  `,
})
export class MyFallback {
  readonly message = input<string>();
  readonly componentId = input<string>();
  readonly retry = input<() => void>();
}
