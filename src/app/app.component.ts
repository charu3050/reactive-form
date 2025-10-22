import { Component } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  NgForm,
  ValidationErrors,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  reactiveForm!: FormGroup;
  constructor(private fb: FormBuilder) {
    this.createForm();
  }
  createForm() {
    this.reactiveForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      dob: ['', [Validators.required, this.noFutureValidator]],
      skills: this.fb.array([]),
    });
  }

  noFutureValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    const inputDate = new Date(value);
    const date = new Date();
    inputDate.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return inputDate > date ? { futureDate: true } : null;
  }

  get skills() {
    return this.reactiveForm.get('skills') as FormArray;
  }

  onAddSkill() {
    this.skills.push(this.fb.control('', Validators.required));
  }

  onRemoveSkill(index: any) {
    this.skills.removeAt(index);
  }

  onSubmit() {
    if (this.reactiveForm.valid) {
      console.log('form is valid');
    } else {
      console.log('form is invalid');
    }
  }
}
