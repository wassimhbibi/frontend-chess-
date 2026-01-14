import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListenligneplayesComponent } from './list-enligne-playes.component';

describe('ListenligneplayesComponent', () => {
  let component: ListenligneplayesComponent;
  let fixture: ComponentFixture<ListenligneplayesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListenligneplayesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListenligneplayesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
