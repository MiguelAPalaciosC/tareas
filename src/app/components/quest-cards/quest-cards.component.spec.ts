import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { QuestCardsComponent } from './quest-cards.component';

describe('QuestCardsComponent', () => {
  let component: QuestCardsComponent;
  let fixture: ComponentFixture<QuestCardsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [QuestCardsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(QuestCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
