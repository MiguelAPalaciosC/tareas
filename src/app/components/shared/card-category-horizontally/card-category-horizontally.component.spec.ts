import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { CardCategoryHorizontallyComponent } from './card-category-horizontally.component';

describe('CardCategoryHorizontallyComponent', () => {
  let component: CardCategoryHorizontallyComponent;
  let fixture: ComponentFixture<CardCategoryHorizontallyComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CardCategoryHorizontallyComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(CardCategoryHorizontallyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
