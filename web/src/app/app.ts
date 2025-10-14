import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Modal } from "@shared/components/modal/modal";
import { Alerts } from "@shared/components/alerts/alerts";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Modal, Alerts],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  protected readonly title = signal('Doodle Chaos');
}
