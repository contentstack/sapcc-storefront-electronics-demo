import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { StorefrontComponent } from '@spartacus/storefront';
import { App } from './app.component';

// The real storefront needs the whole Spartacus setup (store, routing, OCC), so
// the shell is tested with a stand-in that has the same selector.
@Component({ selector: 'cx-storefront', template: '' })
class StorefrontStubComponent {}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .overrideComponent(App, {
        remove: { imports: [StorefrontComponent] },
        add: { imports: [StorefrontStubComponent] },
      })
      .compileComponents();
  });

  it('creates the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the Spartacus storefront', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('cx-storefront')).not.toBeNull();
  });
});
