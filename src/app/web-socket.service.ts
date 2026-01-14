// src/app/web-socket.service.ts
import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Client, IMessage } from '@stomp/stompjs';
import { BehaviorSubject } from 'rxjs';
import * as SockJS from 'sockjs-client';

export interface Invitation {
  id?: number;
  sender: string;
  receiver: string;
  status: string; // PENDING | ACCEPTED | REFUSED
}
export interface Game {
  id: number;
  playerWhite: string;
  playerBlack: string;
  status: string;
}
@Injectable({
  providedIn: 'root'
})
export class WebSocketService implements OnDestroy {
  private stompClient!: Client;
  private onlineUsersSubject = new BehaviorSubject<string[]>([]);
  onlineUsers$ = this.onlineUsersSubject.asObservable();

  private invitationsSubject = new BehaviorSubject<Invitation[]>([]);
  invitations$ = this.invitationsSubject.asObservable();

  private isConnecting = false;

  constructor(private ngZone: NgZone,private router: Router) {}

  connect(): void {
    if (this.stompClient?.active || this.isConnecting) return;
    this.isConnecting = true;

    this.ngZone.runOutsideAngular(() => {
      const socket = new SockJS('http://localhost:8080/ws');
      this.stompClient = new Client({
        webSocketFactory: () => socket as any,
        reconnectDelay: 5000,
        heartbeatIncoming: 4000,
        heartbeatOutgoing: 4000,
        onConnect: () => {
          this.isConnecting = false;
          console.log('[WS] Connected');

          // Subscribe online users
          this.stompClient.subscribe('/topic/online', (msg: IMessage) => {
            const users = JSON.parse(msg.body);
            this.ngZone.run(() => this.onlineUsersSubject.next(users));
          });

          // Subscribe invitations for current user
          const email = sessionStorage.getItem('email');
          if (email) {
      this.stompClient.subscribe(`/topic/invite/${email}`, (msg: IMessage) => {
  const data = JSON.parse(msg.body);

  this.ngZone.run(() => {

    // IF GAME CREATED
    if (data.playerWhite && data.playerBlack) {
      console.log('Game created:', data);

      // redirect to game page
      this.router.navigate(['/pages/Gamechess', data.id]);
      return;
    }

    // ELSE invitation
    const inv = data as Invitation;
    const current = this.invitationsSubject.value;
    this.invitationsSubject.next([...current, inv]);
  });
});

            // Send online
            this.stompClient.publish({ destination: '/app/online', body: email });
          }
        },
        onDisconnect: () => { this.isConnecting = false; }
      });

      this.stompClient.activate();
    });
  }

  sendInvite(receiver: string) {
    const sender = sessionStorage.getItem('email');
    if (!sender) return;
    this.stompClient.publish({
      destination: '/app/invite',
      body: JSON.stringify({ sender, receiver })
    });
  }

  respondInvite(inv: Invitation, action: 'ACCEPTED' | 'REFUSED') {
    const sender = inv.sender;
    const receiver = inv.receiver;
    this.stompClient.publish({
      destination: '/app/respond',
      body: JSON.stringify({ sender, receiver, invitationId: inv.id, action })
    });

    // Remove from notifications
    this.invitationsSubject.next(this.invitationsSubject.value.filter(i => i !== inv));
  }

  disconnect(): void {
    const email = sessionStorage.getItem('email');
    if (this.stompClient?.active && email) {
      this.stompClient.publish({ destination: '/app/offline', body: email });
      this.stompClient.deactivate();
    }
  }

  ngOnDestroy(): void {
    this.disconnect();
  }
}
