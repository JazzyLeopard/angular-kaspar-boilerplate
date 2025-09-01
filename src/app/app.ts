import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DemoComponent } from './demo.component';

@Component({
  selector: 'app-root',
  imports: [DemoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('angular-zardui-project');
}
