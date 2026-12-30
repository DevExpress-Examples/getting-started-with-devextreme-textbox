import { Component } from '@angular/core';
import notify from 'devextreme/ui/notify';
import { DxTextBoxModule } from 'devextreme-angular';
import type { DxTextBoxTypes } from 'devextreme-angular/ui/text-box';

@Component({
  selector: 'app-root',
  imports: [DxTextBoxModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  textBoxValue = '';

  maskRules: Record<string, RegExp> = {
    X: /[02-9]/,
  };

  onValueChanged(e: DxTextBoxTypes.ValueChangedEvent): void {
    this.textBoxValue = e.value ?? '';
  }

  onEnterKey(): void {
    notify('The Enter key pressed', 'success', 2000);
  }
}
