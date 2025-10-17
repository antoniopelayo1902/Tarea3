import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent implements OnInit {
  registroForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registroForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      correo: ['', [Validators.required, Validators.email]],
      edad: ['', [Validators.required, Validators.min(18)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmarPassword: ['', [Validators.required]],
      aceptarTerminos: [false, [Validators.requiredTrue]]
    }, {
      validators: this.passwordsMatchValidator
    });
  }

  // Validador personalizado para verificar que las contraseñas coincidan
  passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmarPassword = control.get('confirmarPassword');

    if (!password || !confirmarPassword) {
      return null;
    }

    if (password.value !== confirmarPassword.value) {
      confirmarPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      // Si las contraseñas coinciden, eliminar el error de mismatch
      const errors = confirmarPassword.errors;
      if (errors) {
        delete errors['passwordMismatch'];
        if (Object.keys(errors).length === 0) {
          confirmarPassword.setErrors(null);
        }
      }
      return null;
    }
  }

  // Getter para facilitar el acceso a los controles del formulario
  get f() {
    return this.registroForm.controls;
  }

  // Método para verificar si un campo es inválido y ha sido tocado
  isFieldInvalid(fieldName: string): boolean {
    const field = this.registroForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched || this.submitted));
  }

  // Método para obtener el mensaje de error de un campo específico
  getErrorMessage(fieldName: string): string {
    const field = this.registroForm.get(fieldName);
    
    if (!field || !field.errors) {
      return '';
    }

    if (field.errors['required']) {
      return 'Este campo es requerido';
    }

    if (fieldName === 'nombre' && field.errors['minlength']) {
      return 'El nombre debe tener al menos 2 caracteres';
    }

    if (fieldName === 'correo' && field.errors['email']) {
      return 'Formato de correo inválido';
    }

    if (fieldName === 'edad' && field.errors['min']) {
      return 'Debes ser mayor de 18 años';
    }

    if (fieldName === 'password' && field.errors['minlength']) {
      return 'La contraseña debe tener al menos 8 caracteres';
    }

    if (fieldName === 'confirmarPassword' && field.errors['passwordMismatch']) {
      return 'Las contraseñas no coinciden';
    }

    if (fieldName === 'aceptarTerminos' && field.errors['required']) {
      return 'Debes aceptar los términos y condiciones';
    }

    return '';
  }

  // Método para manejar el submit del formulario
  onSubmit(): void {
    this.submitted = true;

    // Validación adicional en la clase del componente
    if (this.registroForm.invalid) {
      console.warn('Formulario inválido. No se puede enviar.');
      Object.keys(this.registroForm.controls).forEach(key => {
        const control = this.registroForm.get(key);
        if (control && control.invalid) {
          control.markAsTouched();
        }
      });
      return;
    }

    // Si el formulario es válido, mostrar los datos en consola
    console.log('Formulario válido. Datos del usuario:');
    console.log({
      nombre: this.registroForm.value.nombre,
      correo: this.registroForm.value.correo,
      edad: this.registroForm.value.edad,
      password: this.registroForm.value.password,
      aceptarTerminos: this.registroForm.value.aceptarTerminos
    });

    // Opcional: resetear el formulario después del envío
    // this.registroForm.reset();
    // this.submitted = false;
  }
}