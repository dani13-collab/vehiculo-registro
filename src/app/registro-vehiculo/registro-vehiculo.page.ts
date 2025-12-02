import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro-vehiculo',
  templateUrl: './registro-vehiculo.page.html',
  styleUrls: ['./registro-vehiculo.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule, FormsModule]
})
export class RegistroVehiculoPage implements OnInit {

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      marca: ['', Validators.required],
      anio: ['', Validators.required],
      placa: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  registrar() {
    if (this.form.invalid) return;
    console.log(this.form.value);
  }

  get marca() { return this.form.get('marca'); }
  get anio() { return this.form.get('anio'); }
  get placa() { return this.form.get('placa'); }

}
