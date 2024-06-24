import { CommonModule } from '@angular/common';
import { NgModule, Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { SpinnerComponent } from './components/spinner/spinner.component';

const bundle: Type<any>[] = [
  CommonModule,
  FormsModule,
  FontAwesomeModule,
  SpinnerComponent,
];

@NgModule({
  imports: [bundle],
  exports: [bundle],
})
export class SharedModule { }
