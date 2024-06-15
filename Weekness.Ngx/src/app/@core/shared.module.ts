import { CommonModule } from '@angular/common';
import { NgModule, Type } from '@angular/core';
import { FormsModule } from '@angular/forms';

const bundle: Type<any>[] = [
  CommonModule,
  FormsModule,
];

@NgModule({
  imports: [bundle],
  exports: [bundle],
})
export class SharedModule { }
