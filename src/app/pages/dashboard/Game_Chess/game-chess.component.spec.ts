import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GamechessComponent } from './game-chess.component';

describe('GamechessComponent', () => {
  let component: GamechessComponent;
  let fixture: ComponentFixture<GamechessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GamechessComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GamechessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
