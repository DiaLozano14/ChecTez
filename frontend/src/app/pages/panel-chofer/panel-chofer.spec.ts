import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PanelChofer } from './panel-chofer';

describe('PanelChofer', () => {
  let component: PanelChofer;
  let fixture: ComponentFixture<PanelChofer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelChofer],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelChofer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
