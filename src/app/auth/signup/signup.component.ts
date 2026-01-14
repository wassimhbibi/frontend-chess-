import { Component, OnInit } from '@angular/core'; 
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ServiceService } from 'src/app/service.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {

  validationform!: UntypedFormGroup;
  submit = false;
  passTextType = false;
  fieldTextType = false;

  constructor(private formBuilder: UntypedFormBuilder, private service: ServiceService, private router: Router) { }

  ngOnInit(): void {
    this.validationform = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/)
      ]],
      cpassword: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });
  }

  // Custom validator to check if password and confirm password match
  passwordMatchValidator(form: UntypedFormGroup) {
    const password = form.get('password')?.value;
    const cpassword = form.get('cpassword')?.value;
    return password === cpassword ? null : { mismatch: true };
  }

  togglePassFieldTextType() {
    this.passTextType = !this.passTextType;
  }

  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }

  validSubmit() {
    this.submit = true;
    if (this.validationform.invalid) {
      if (this.validationform.errors?.['mismatch']) {
        Swal.fire('Error', 'Passwords do not match', 'error');
      }
      return;
    }

    this.service.signup(this.validationform.value).subscribe({
      next: (res: any) => {
        Swal.fire('Success', 'Account created successfully', 'success').then(() => {
          this.router.navigate(['/auth/signin']);
        });
      },
      error: (err: any) => {
        Swal.fire('Error', err.error || 'Something went wrong', 'error');
      }
    });
  }

  get form() {
    return this.validationform.controls;
  }
}
