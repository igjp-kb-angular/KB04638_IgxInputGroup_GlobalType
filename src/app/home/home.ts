import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxInputDirective, IgxInputGroupComponent, IgxLabelDirective } from '@infragistics/igniteui-angular/input-group';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxInputGroupComponent, IgxInputDirective, IgxLabelDirective],
})
export class Home {
}
