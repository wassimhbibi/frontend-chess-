import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceService } from 'src/app/service.service';
import { WebSocketService } from 'src/app/web-socket.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})


export class SigninComponent implements OnInit {

  fieldTextType!: boolean;
  validationform!: UntypedFormGroup;
  submit!: boolean;
  formsubmit!: boolean;

  constructor(private formBuilder: UntypedFormBuilder ,private wsService: WebSocketService, private router: Router, private service : ServiceService) { }

  ngOnInit(): void {
      this.validationform = this.formBuilder.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/)]],
      });

    document.body.classList.add('bg-secondary');
  }





validSubmit(): void {
  this.submit = true;
  if (this.validationform.valid) {
    // Handle successful login
    console.log('Form values:', this.validationform.value);
  }


  this.service.Rech(this.validationform.value).subscribe(
    (res: any) => {
      const token = res?.token;
      if (token) {
        this.service.setToken(token);

        // Store email for WS
        sessionStorage.setItem('email', this.validationform.value.email);

        // Connect WebSocket after login
        this.wsService.connect();

        Swal.fire({
          title: 'Succès !',
          text: 'Vous êtes connecté.',
          icon: 'success',
          confirmButtonText: 'OK'
        }).then(() => {
          this.router.navigate(['pages/vendor/List_enligne_playes']);
        });
      }
    },
    err => {
      Swal.fire({
        icon: 'error',
        title: 'Oups...',
        text: 'E-mail ou mot de passe invalide.',
      });
    }
  );
}

   toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }





  get form() {
    return this.validationform.controls;
  }

}
