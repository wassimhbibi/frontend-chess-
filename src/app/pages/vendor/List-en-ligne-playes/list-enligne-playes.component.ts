// src/app/vendor/List_enligne_playes/List_enligne_playes.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { WebSocketService, Invitation } from 'src/app/web-socket.service';

@Component({
  selector: 'app-List_enligne_playes',
  templateUrl: './list-enligne-playes.component.html',
  styleUrls: ['./list-enligne-playes.component.scss']
})
export class ListenligneplayesComponent implements OnInit, OnDestroy {
  onlineUsers: string[] = [];
  invitations: Invitation[] = [];
  currentUser!: string;

  private onlineSub!: Subscription;
  private invSub!: Subscription;

  constructor(private wsService: WebSocketService) {}

  ngOnInit(): void {
    this.currentUser = sessionStorage.getItem('email') || '';

    this.onlineSub = this.wsService.onlineUsers$.subscribe(users => {
      // 🔥 FILTER: remove self
      this.onlineUsers = users.filter(u => u !== this.currentUser);
    });

    this.invSub = this.wsService.invitations$.subscribe(inv => this.invitations = inv);

    this.wsService.connect();
  }

  ngOnDestroy(): void {
    this.onlineSub.unsubscribe();
    this.invSub.unsubscribe();
  }

  inviteUser(user: string) {
    this.wsService.sendInvite(user);
  }
}

