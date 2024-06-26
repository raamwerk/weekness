import { CommonModule } from '@angular/common';
import { NgModule, Type } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

const bundle: Type<any>[] = [
  CommonModule,
  FormsModule,
  FontAwesomeModule,
];

@NgModule({
  imports: [bundle],
  exports: [bundle],
})
export class SharedModule { }
